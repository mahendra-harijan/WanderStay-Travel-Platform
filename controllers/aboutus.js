// controllers/aboutController.js
module.exports.renderAboutPage = (req, res) => {
    const companyInfo = {
        projectName: "Wanderstay Travel Platform",
        developer: "Mahendra Harijan",
        startDate: "October 2024",
        endDate: "December 2024",
        profileImage: "/image/photo.jpg",
        technologies: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap 5"],
        features: ["User Authentication", "CRUD Operations", "Image Upload"],
        links: {
            github: "https://github.com/mahendraharijan/wanderlust",
            linkedin: "https://linkedin.com/in/mahendraharijan",
            portfolio: "https://mahendra-harijan.netlify.app",
            email: "mahendra201118@gmail.com"
        }
    };

    // Get flash messages if using connect-flash
    const messages = {
        success: req.flash ? req.flash('success') : null,
        error: req.flash ? req.flash('error') : null
    };

    res.render('aboutus', { 
        title: 'About Wanderstay',
        company: companyInfo,
        currentYear: new Date().getFullYear(),
        user: req.user || null,
        messages: messages // Make sure to pass messages
    });
};