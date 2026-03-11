// controllers/aboutController.js
module.exports.renderAboutPage = (req, res) => {
    const companyInfo = {
        projectName: "Wanderstay Travel Platform",
        developer: "Mahendra Harijan",
        startDate: "Nov 2025",
        endDate: "Dec 2025",
        profileImage: "/image/photo.jpg",
        technologies: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap 5"],
        features: ["User Authentication", "CRUD Operations", "Image Upload"],
        links: {
            github: "https://github.com/mahendra-harijan/",
            githubsource: "https://github.com/mahendra-harijan/WanderStay-Travel-Platform",
            linkedin: "https://linkedin.com/in/mahendra-harijan",
            portfolio: "https://mahendraharijan.me",
            email: "mahendra.harijan093@gmail.com"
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