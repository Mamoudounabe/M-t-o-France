from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from starlette.responses import JSONResponse

from api.routes.historical_router import historical_router

app = FastAPI(title="API des runner")

# --- Middleware CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    errors = exc.errors()
    message = errors[0].get("msg", "Invalid Request")
    return JSONResponse(status_code=422, content={"message": message})

@app.get("/ping")
async def ping():
    return {"ping": "pong"}

@app.get("/")
async def root():
    return {"message": "It works"}

app.include_router(historical_router)