# Dinu’s Azure Serverless REST API (Node.js & API Management)

This project is my own implementation of a simple **serverless REST API** built using  
**Azure Functions**, **Node.js**, and **Azure API Management (APIM)**.

I created this project to understand how serverless functions work, how HTTP triggers receive data, and how APIM can be used to expose multiple backend functions as a single, clean API.

---

## 🚀 Project Overview

This Function App exposes two HTTP-triggered serverless functions:

- **Person Function** – returns a greeting for a given person name  
- **Planet Function** – returns a message for a given planet name  

Both endpoints support:

- **Path parameters** — `/api/person/Dinu`, `/api/planet/Mars`  
- **Query parameters** — `/api/person?name=Dinu`, `/api/planet?planet=Mars`

This project helped me learn:

- How to create and structure Azure Functions in Node.js  
- How HTTP triggers and bindings work  
- How route templates work inside `function.json`  
- How to use Azure API Management to rewrite routes and expose a unified API  

---

## 🔗 Local Endpoints

When running with Azure Functions Core Tools:

```txt
GET http://localhost:7071/api/person
GET http://localhost:7071/api/person/{name}
GET http://localhost:7071/api/person?name={name}

GET http://localhost:7071/api/planet
GET http://localhost:7071/api/planet/{planet}
GET http://localhost:7071/api/planet?planet={planet}

```

Example responses:

```json
{
  "message": "Hello Dinu, this is Dinu's custom Person API function responding.",
  "developer": "Dinu",
  "source": "Azure Function (Person - Node.js)"
}

```

```json
{
  "message": "Welcome to Mars! This response is from Dinu's custom Planet API.",
  "developer": "Dinu",
  "source": "Azure Function (Planet - Node.js)"
}

```

## How I used Azure API Management (APIM)

After deploying the Function App to Azure, I imported it into **Azure API Management**.  
In APIM, I wanted the public API to look clean and consistent, so I used **inbound processing policies** to rewrite the URLs.

For example, I expose this public route:

```text
GET /api/v1/people/{name}
```

but internally it calls the Function App route:

```text
/person/{name}
```

A simplified inbound policy for that operation looks like this:

```xml
<policies>
  <inbound>
    <base />
    <!-- Rewrite public URL /api/v1/people/{name} to backend function /person/{name} -->
    <rewrite-uri template="/person/@(context.Request.MatchedParameters["name"])" />
  </inbound>
  <backend>
    <base />
  </backend>
  <outbound>
    <base />
  </outbound>
  <on-error>
    <base />
  </on-error>
</policies>
```

I can repeat the same idea for planets, for example mapping:

- Public: `/api/v1/planets/{planet}`  
- Backend: `/planet/{planet}`  

This helped me understand how APIM can sit in front of Azure Functions and give me a single, homogeneous REST API even if the backend routes are a bit different.

## How to run this project locally

1. Install prerequisites:
   - Node.js  
   - Azure Functions Core Tools  
   - Azure CLI (optional but recommended)  
   - Git  
   - VS Code (recommended)

2. Clone this repository:

   ```bash
   git clone https://github.com/dinushi21/nodejs-azure-API.git
   cd nodejs-azure-API
   ```

3. Install dependencies (none defined yet, but this keeps the workflow standard):

   ```bash
   npm install
   ```

4. Make sure you have a `local.settings.json` file (not committed to Git) with at least:

   ```json
   {
     "IsEncrypted": false,
     "Values": {
       "AzureWebJobsStorage": "UseDevelopmentStorage=true",
       "FUNCTIONS_WORKER_RUNTIME": "node"
     }
   }
   ```

5. Start the Functions host:

   ```bash
   func start
   ```

6. Test the endpoints at:

  ```bash
  http://localhost:7071/api/person
  http://localhost:7071/api/planet

   ```


## Deployment to Azure (high-level steps)

1. Create an Azure Function App.
   - VS Code Azure Functions extension 
3. In the Azure Portal, create an **API Management** instance.  
4. Import the Function App into API Management.  
5. Configure **inbound processing rules** (for example, to normalize routes so the API looks consistent).

## Notes

This project is intentionally small and focused on learning:
- Basic Function App structure  
- HTTP triggers  
- Route templates  
- How this fits into an API Management setup  

I may extend it later with more operations, validation, or versioned APIs.

Author

Dinushi
Node.js Developer | Cloud Learner | Azure Enthusiast