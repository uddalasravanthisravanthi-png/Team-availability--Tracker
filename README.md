# Team Availability Tracker

## Project Description

A responsive web application that helps manage
team members' availability.

## Technologies Used

- Python
- Flask
- SQLite
- HTML
- CSS
- JavaScript

## Features

- Display team members
- Available and unavailable status
- Toggle availability
- Save changes in SQLite database
- Available members count
- Responsive mobile design
- Error handling

## Installation

1. Clone the repository.

2. Install dependencies:

   pip install -r requirements.txt

3. Run the application:

   python app.py

4. Open your browser:

   http://127.0.0.1:5000

## API Endpoints

GET /members

PATCH /members/<id>

## Database

SQLite database stores member details
and availability status.