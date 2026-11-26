import z from "zod"

export const registerschema = z.object({
    name : z.string().min(3,"Name must contain 3 letters"),
    email : z.string().email("Enter valid email"),
    phno : z.string().length(10,"Invalid mobile number"),
    pass : z.string().min(8,"password must contain 8 characters"),
    cpass : z.string().min(8,"password must contain 8 characters")
})
