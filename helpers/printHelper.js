// export function to print age
export function printAge(age) {
    console.log(`Age: ${age}`)
}

// class with methods
class CustomerDitails {
    /**
     * this method prints first name
     * @param {string} fisrtName 
     */
    printFirstName(fisrtName) {
        console.log("First Name: " + fisrtName)
    }
    /**
     * this method prints last name
     * @param {string} lastName 
     */
    printLastName(lastName) {
        console.log("Last Name: " + lastName)
    }
}

// export instance of the class
export const customerDitailsInstance = new CustomerDitails()