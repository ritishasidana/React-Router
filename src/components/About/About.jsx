import React from 'react'
import {Link} from 'react-router-dom'

export default function About() {
    return (
        <div className="py-16 bg-white">
            <div className="container px-6 m-auto text-gray-600 md:px-12 xl:px-6">
                <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
                    <div className="md:5/12 lg:w-5/12">
                        <img
                            src="https://media.istockphoto.com/id/1277520107/photo/multitasking-young-female-entrepreneur-at-home-office.jpg?s=612x612&w=0&k=20&c=4NEZtHyd117eotqOSgXOxJ0lP9mvkqVhHn3a7HyUJvE="
                            alt="image"
                        />
                    </div>
                    <div className="md:7/12 lg:w-6/12">
                        <h2 className="text-2xl font-bold text-gray-900 md:text-4xl">
                            About my learning journey
                        </h2>
                        <p className="mt-6 text-gray-600">
                            I’m Ritisha, a B.Tech student who is currently learning frontend development with React.
I enjoy building small projects to understand how modern web applications are structured and styled.

                        </p>
                        <p className="mt-4 text-gray-600">
                            This website is part of my hands-on learning process. 
I built it while exploring React Router, reusable components, layouts, and basic UI design principles.

                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}