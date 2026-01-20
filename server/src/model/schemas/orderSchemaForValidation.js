export const orderSchemaForValidation = {
    //customer_name, phoneno, address
    customer_name : {
        notEmpty:{
            errorMessage:"Name must not be empty"
        },
        isString :{
            errorMessage : "Name must be a string"
        }
    },
    phoneno : {
        notEmpty:{
            errorMessage:"phoneno must not be empty"
        }
    },
    address : {
        notEmpty:{
            errorMessage:"Address must not be empty"
        }
    },
    orderItem_id : {
        notEmpty:{
            errorMessage:"Name must not be empty"
        },
        isString :{
            errorMessage : "Name must be a string"
        }
    }
}