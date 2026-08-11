import json
import os
from typing import Any, Optional

import unipile
import uvicorn
from dotenv import load_dotenv
from fastapi import Body, FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, PlainTextResponse, Response
from unipile.api.accounts_api import AccountsApi
from unipile.api.custom_auth_api import CustomAuthApi
from unipile.exceptions import ApiException

load_dotenv()

key = os.getenv("UNIPILE_API_KEY", "")

configuration = unipile.Configuration()
if key:
    configuration.api_key["apiKey"] = key
api_client = unipile.ApiClient(configuration)

custom_auth_api = CustomAuthApi(api_client)
accounts_api = AccountsApi(api_client)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _to_response_data(value: Any) -> Any:
    if hasattr(value, "to_dict") and callable(value.to_dict):
        return value.to_dict()
    return value


def _api_exception_to_body(exception: ApiException) -> Any:
    if exception.data is not None:
        return _to_response_data(exception.data)

    if exception.body:
        try:
            return json.loads(exception.body)
        except json.JSONDecodeError:
            return exception.body

    return exception.reason or "Unknown error"


def _error_response(exception: ApiException) -> Response:
    status_code = exception.status or 500
    body = _api_exception_to_body(exception)
    if isinstance(body, (dict, list)):
        return JSONResponse(status_code=status_code, content=body)
    return PlainTextResponse(status_code=status_code, content=str(body))


def _post_custom_auth(path: str, body: Any) -> Any:
    params = custom_auth_api.api_client.param_serialize(
        method="POST",
        resource_path=path,
        path_params={},
        query_params=[],
        header_params={
            "Accept": "application/json",
            "Content-Type": "application/json",
        },
        body=body,
        post_params=[],
        files={},
        auth_settings=["apiKey"],
        collection_formats={},
        _host=None,
        _request_auth=None,
    )
    response_data = custom_auth_api.api_client.call_api(*params)
    response_data.read()
    return json.loads(response_data.data.decode("utf-8"))


@app.post("/auth-intent")
def auth_intent(body: Any = Body(...)) -> Response:
    try:
        params = custom_auth_api._start_auth_intent_serialize(
            start_auth_intent_request=body,
            _request_auth=None,
            _content_type=None,
            _headers=None,
            _host_index=0,
        )
        response_data = custom_auth_api.api_client.call_api(*params)
        response_data.read()
        response = custom_auth_api.api_client.response_deserialize(
            response_data=response_data,
            response_types_map={"200": "SolveCheckpoint200Response"},
        ).data
        return JSONResponse(content=_to_response_data(response))
    except ApiException as exception:
        return _error_response(exception)


@app.post("/solve-checkpoint")
def solve_checkpoint(body: Any = Body(...)) -> Response:
    try:
        params = custom_auth_api._solve_checkpoint_serialize(
            solve_checkpoint_request=body,
            _request_auth=None,
            _content_type=None,
            _headers=None,
            _host_index=0,
        )
        response_data = custom_auth_api.api_client.call_api(*params)
        response_data.read()
        response = custom_auth_api.api_client.response_deserialize(
            response_data=response_data,
            response_types_map={"200": "SolveCheckpoint200Response"},
        ).data
        return JSONResponse(content=_to_response_data(response))
    except ApiException as exception:
        return _error_response(exception)


@app.post("/request-checkpoint")
def request_checkpoint(body: Any = Body(...)) -> Response:
    try:
        return JSONResponse(
            content=_post_custom_auth("/v2/auth/checkpoint/request", body)
        )
    except ApiException as exception:
        return _error_response(exception)


@app.get("/oauth-callback")
def oauth_callback(account_id: Optional[str] = None) -> Response:
    if account_id is None:
        return PlainTextResponse(status_code=400, content="Missing account_id")

    try:
        response = accounts_api.get_account(account_id)
    except ApiException as exception:
        return _error_response(exception)

    account_name = response.name or response.id
    return PlainTextResponse(
        content=f"Account {account_name} is successfully authenticated"
    )


if __name__ == "__main__":
    uvicorn.run("src.main:app", host="0.0.0.0", port=4000, reload=True)
