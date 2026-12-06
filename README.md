# Ex09 Event Registration Web Application
# Date:03-12-2026
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:
HTML
```

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Registration</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>

    <nav class="navbar">
        <h2>EventHub</h2>
        <a href="#register">Register Now</a>
    </nav>

    <section class="hero">
        <div class="hero-content">
            <h1>TECH INNOVATION 2026</h1>
            <p>Explore Technology. Connect with Innovators.
               Build Your Future.</p>

            <h3>December 20, 2026 | Chennai</h3>

            <a href="#register" class="hero-btn">
                Join the Event
            </a>
        </div>
    </section>

    <section class="about">
        <h2>About The Event</h2>
        <p>
            Join us for an exciting technology event featuring
            expert speakers, interactive sessions, networking
            opportunities and innovative ideas.
        </p>

        <div class="features">
            <div class="feature">
                <h3>Expert Speakers</h3>
                <p>Learn from industry professionals.</p>
            </div>

            <div class="feature">
                <h3>Networking</h3>
                <p>Connect with students and professionals.</p>
            </div>

            <div class="feature">
                <h3>Workshops</h3>
                <p>Explore practical technology skills.</p>
            </div>
        </div>
    </section>

    <section class="registration" id="register">

        <h2>Event Registration</h2>
        <p>Fill in your details to reserve your seat.</p>

        <form id="registrationForm">

            <label>Full Name</label>
            <input type="text" id="name"
                   placeholder="Enter your full name" required>

            <label>Email Address</label>
            <input type="email" id="email"
                   placeholder="Enter your email" required>

            <label>Phone Number</label>
            <input type="tel" id="phone"
                   placeholder="Enter 10 digit phone number"
                   pattern="[0-9]{10}" required>

            <label>Select Event</label>
            <select id="event" required>
                <option value="">Choose an event</option>
                <option>AI and Machine Learning</option>
                <option>Web Development</option>
                <option>Cyber Security</option>
                <option>Data Science</option>
            </select>

            <label>Event Date</label>
            <input type="date" id="date" required>

            <button type="submit">Register Now</button>

        </form>

        <p id="message"></p>

    </section>

    <footer>
        <p>© 2026 EventHub | All Rights Reserved</p>
    </footer>

    <script src="script.js"></script>

</body>
</html>
```
CSS
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f4f6fb;
    color: #222;
}

/* Navigation */
.navbar {
    background: #171735;
    color: white;
    padding: 20px 8%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.navbar a {
    color: white;
    text-decoration: none;
    background: #7357e8;
    padding: 10px 20px;
    border-radius: 5px;
}

/* Hero section */
.hero {
    min-height: 400px;
    background: linear-gradient(120deg, #171735, #6244cf);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 40px 20px;
}

.hero h1 {
    font-size: 42px;
    margin-bottom: 20px;
}

.hero p {
    font-size: 18px;
    margin-bottom: 20px;
}

.hero h3 {
    margin-bottom: 30px;
}

.hero-btn {
    background: white;
    color: #6244cf;
    text-decoration: none;
    padding: 13px 25px;
    border-radius: 6px;
    font-weight: bold;
}

/* About section */
.about {
    text-align: center;
    padding: 60px 10%;
}

.about h2 {
    margin-bottom: 20px;
    color: #29205f;
}

.about > p {
    line-height: 1.7;
}

.features {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin-top: 35px;
    flex-wrap: wrap;
}

.feature {
    background: white;
    padding: 25px;
    border-radius: 10px;
    width: 250px;
    box-shadow: 0 3px 12px #ddd;
}

.feature h3 {
    color: #6244cf;
    margin-bottom: 12px;
}

/* Registration form */
.registration {
    max-width: 550px;
    margin: 30px auto 60px;
    background: white;
    padding: 35px;
    border-radius: 12px;
    box-shadow: 0 4px 20px #ddd;
}

.registration h2,
.registration > p {
    text-align: center;
    margin-bottom: 15px;
}

.registration h2 {
    color: #29205f;
}

form label {
    display: block;
    margin-top: 15px;
    font-weight: bold;
}

form input,
form select {
    width: 100%;
    padding: 12px;
    margin-top: 8px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

form button {
    width: 100%;
    padding: 14px;
    margin-top: 25px;
    background: #6244cf;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
}

form button:hover {
    background: #4229a0;
}

#message {
    color: green;
    font-weight: bold;
    margin-top: 15px;
}

/* Footer */
footer {
    background: #171735;
    color: white;
    text-align: center;
    padding: 20px;
}

/* Responsive design */
@media (max-width: 600px) {
    .hero h1 {
        font-size: 30px;
    }

    .registration {
        margin: 20px;
    }
}
```
JS
```

const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    const message = document.getElementById("message");

    message.innerHTML =
        "Thank you, " + name +
        "! Your registration was successful.";

    form.reset();

});
```

# OUTPUT:
![alt text](<Screenshot 2026-12-06 215632.png>)
# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
