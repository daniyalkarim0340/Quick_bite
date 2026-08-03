
import { CustomError } from "../handlers/CustomError.js"

const schemaValidation = (schema) => {
    return (req, res, next) => {


        // Check if the request body is empty
        if (!req.body || Object.keys(req.body).length === 0) {
            return next(new CustomError(400, 'Request body is required'));
        }

        // Validate the request body against the schema
        const result = schema.safeParse(req.body)


        // If validation is successful, proceed to the next middleware or route handler
        if (result.success) {
            req.body = result.data
            return next()
        }

        // If validation fails, return structured validation errors
        let errors = {}
        if (result.error && result.error.issues) {
            result.error.issues.forEach((err) => {
                const field = err.path[0]
                errors[field] = err.message
            })
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors,
            })
        }


    }
}

export { schemaValidation }