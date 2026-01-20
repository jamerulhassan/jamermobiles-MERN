export const userSchemaForValidation = {
    user_name :{
        notEmpty:{
            errorMessage:"User name must not be empty"
        },
        isLength : {
            options : {min : 3, max : 12},
            errorMessage : "User name length requirement is not met"
        },
        isString :{
            errorMessage : "User name must be a string"
        }
    },
    password : {
        notEmpty:{
            errorMessage:"password must not be empty"
        }
    },
    address : {
        notEmpty:{
            errorMessage:"Address must not be empty"
        }
    }
}