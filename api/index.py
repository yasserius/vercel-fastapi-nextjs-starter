from fastapi import FastAPI
from mangum import Mangum

app = FastAPI()

@app.get("/api/hello")
def hello_world():
    return {"message": "Hello from FastAPI backend!"}

handler = Mangum(app, lifespan="off")