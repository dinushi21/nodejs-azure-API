module.exports = async function (context, req) {
    // Read name from either query string or route parameter
    const nameFromQuery = req.query.name;
    const nameFromRoute = req.params.name;
    const name = nameFromRoute || nameFromQuery || "Unknown Person";

    context.log(`Dinu's Person function invoked for: ${name}`);

    const responseBody = {
    message: `Hello ${name}, this is Dinu's custom Person API function responding.`,
    developer: "Dinu",
    source: "Azure Function (Person - Node.js)"
};

    context.res = {
        status: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: responseBody
    };
    
};
