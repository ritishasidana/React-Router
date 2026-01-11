import React from "react";

function Contact() {
  return (
    <div className="max-w-screen-xl px-6 py-16 mx-auto">
      
      {/* Heading */}
      <h1 className="mb-4 text-4xl font-bold text-gray-900">
        Contact Me
      </h1>

      <p className="max-w-2xl mb-12 text-gray-600">
        Feel free to reach out for collaboration, learning discussions,
        or opportunities. I’m always happy to connect and learn from others.
      </p>

      {/* Contact Cards */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

        {/* Email */}
        <div className="p-6 transition border rounded-lg hover:shadow-md">
          <h3 className="mb-2 text-xl font-semibold">📧 Email</h3>
          <p className="text-gray-600">
            ritishasidana123@gmail.com
          </p>
        </div>

        {/* GitHub */}
        <div className="p-6 transition border rounded-lg hover:shadow-md">
          <h3 className="mb-2 text-xl font-semibold">💻 GitHub</h3>
          <a
            href="https://github.com/ritishasidana"
            target="_blank"
            rel="noreferrer"
            className="text-orange-600 hover:underline"
          >
            github.com/your-ritishasidana
          </a>
        </div>

        {/* LinkedIn */}
        <div className="p-6 transition border rounded-lg hover:shadow-md">
          <h3 className="mb-2 text-xl font-semibold">🔗 LinkedIn</h3>
          <a
            href="https://www.linkedin.com/in/ritisha-sidana-8bb561318"
            target="_blank"
            rel="noreferrer"
            className="text-orange-600 hover:underline"
          >
            linkedin.com/in/ritisha-sidana
        </a>
        </div>

      </div>

      {/* Bottom Note */}
      <p className="max-w-2xl mt-12 text-gray-500">
        This website is part of my learning journey while exploring React,
        routing, layouts, and frontend design.
      </p>
    </div>
  );
}

export default Contact;
