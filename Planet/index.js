module.exports = async function (context, req) {
    // Read planet from either query string or route parameter
    const planetFromQuery = req.query.planet;
    const planetFromRoute = req.params.planet;
    const planet = planetFromRoute || planetFromQuery || "Unknown Planet";

    context.log(`Dinu's Planet function invoked for: ${planet}`);


    const responseBody = {
    message: `Welcome to ${planet}! This response is from Dinu's custom Planet API.`,
    developer: "Dinu",
    source: "Azure Function (Planet - Node.js)"
};


    context.res = {
        status: 200,
        headers: {
            "Content-Type": "application/json"
        },
        body: responseBody
    };
};
