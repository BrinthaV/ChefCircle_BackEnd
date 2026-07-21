const feedbacks = require("../models/feedbacks")

exports.sendFeedback = async(req,res)=>{
    try{
        const {name,email,rating,feedback} = req.body;
        const newFeedbackInfo = await feedbacks.create({
            name,
            email,
            rating,
            feedback
        });
        res.status(201).json({message:"Thank you for your feedback"})
    }catch(err){
        console.error(err);
        res.status(500).json({status:"Failure",message:"Sorry for the inconvenience. Your feedback Info Not added", error:err.message})
    }
}

//To send the mail to Admin, yet to implement
exports.submitFeedback = async (req, res) => {
    const { name, email, rating, feedback } = req.body;
    // Save to MongoDB (optional)
    await transporter.sendMail({
        from: process.env.EMAIL,
        to: process.env.EMAIL,
        subject: "Chef Circle Feedback",
        html: `
            <h2>New Feedback Received</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            <p><b>Rating:</b> ⭐ ${rating}/5</p>
            <p><b>Feedback:</b></p>
            <p>${feedback}</p>        `
    });

    res.json({
        message: "Feedback submitted successfully."
    });

};

const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
});