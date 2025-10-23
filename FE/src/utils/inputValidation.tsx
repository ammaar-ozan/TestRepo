export const useValidateInput = ({...data}: {[key: string]: string}) => {
    for (let i in data) {
        if (data[i].trim() === "") {
            return false
        }
    }
    return true
}

export const useEmailValidate = (email: string) => {
    const RawEmail = email.split('@').includes('gmail.com')
    return RawEmail
}