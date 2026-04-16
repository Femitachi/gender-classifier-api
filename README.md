# Gender Classifier API

An Express API that classifies a name using the Genderize API.

## Endpoint

GET /api/classify?name=john

## Example Success Response

{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-16T15:00:00.000Z"
  }
}

## Run Locally

npm install
npm start