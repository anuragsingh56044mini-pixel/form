export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            success: false,
            message: "Method not allowed"
        });
    }

    const { name, roll, className, hobby } = req.body;

    try {
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Student Form <onboarding@resend.dev>",
                to: ["anuragsingh56044mini@gmail.com"],
                subject: "New Student Form Submission",
                text: `
Name: ${name}
Roll Number: ${roll}
Class: ${className}
Hobby: ${hobby}
                `
            })
        });

        if (!response.ok) {
            return res.status(500).json({
                success: false,
                message: "Failed to send data"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Form submitted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}
