"use client";
import React, { useState } from "react";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
import Link from "next/link";
import Image from "next/image";
import { FaEnvelope } from "react-icons/fa";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const data = {
      email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
    };
    const JSONdata = JSON.stringify(data);
    const endpoint = "/api/send";

    // Form the request for sending data to the server.
    const options = {
      // The method is POST because we are sending data.
      method: "POST",
      // Tell the server we're sending JSON.
      headers: {
        "Content-Type": "application/json",
      },
      // Body of the request is the JSON data we created above.
      body: JSONdata,
    };

    try {
      const response = await fetch(endpoint, options);
      const resData = await response.json();

      if (response.status === 200) {
        console.log("Message sent.");
        setEmailSubmitted(true);
      } else {
        setErrorMessage("Failed to send message. Please try again.");
        console.error("Failed to send message:", resData);
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again later.");
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative"
    >
      <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/20 to-transparent rounded-full h-80 w-80 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2"></div>
      <div className="z-10">
        <h5 className="text-xl font-display font-bold gradient-text my-2">
          Let&apos;s Connect
        </h5>
        <p className="text-muted mb-4 max-w-md font-body">
          I&apos;m currently looking for new opportunities, my inbox is always
          open. Whether you have a question or just want to say hi, I&apos;ll
          try my best to get back to you!
        </p>
        
        <div className="flex items-center space-x-2 text-muted mb-4 font-body">
          <FaEnvelope className="text-gold" />
          <span>ouma.godwin10@gmail.com</span>
        </div>
        
        <div className="socials flex flex-row gap-2">
          <Link href="https://github.com/garveyshah">
            <Image src={GithubIcon} alt="Github Icon" />
          </Link>
          <Link href="https://www.linkedin.com/in/ouma-ouma-a01716267">
            <Image src={LinkedinIcon} alt="Linkedin Icon" />
          </Link>
        </div>
      </div>
      <div>
        {emailSubmitted ? (
          <div className="bg-card backdrop-blur-sm p-6 rounded-xl border border-border text-center">
            <h3 className="text-xl font-semibold font-display text-green mb-2">Thank You!</h3>
            <p className="text-bone mb-4 font-body">
              Your message has been sent successfully. I&apos;ll get back to you soon!
            </p>
            <button 
              onClick={() => setEmailSubmitted(false)}
              className="bg-gradient-to-br from-ember to-ember2 hover:shadow-lg hover:shadow-ember/30 text-white font-body font-medium py-2 px-4 rounded-lg transition-all duration-280"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="text-bone block mb-2 text-sm font-medium font-body"
              >
                Your email
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                className="bg-surface border border-border placeholder-muted text-bone text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-220 font-body"
                placeholder="your.email@example.com"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="text-bone block text-sm mb-2 font-medium font-body"
              >
                Subject
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                className="bg-surface border border-border placeholder-muted text-bone text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-220 font-body"
                placeholder="Just saying hi"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="message"
                className="text-bone block text-sm mb-2 font-medium font-body"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                required
                rows="4"
                className="bg-surface border border-border placeholder-muted text-bone text-sm rounded-lg block w-full p-2.5 focus:ring-2 focus:ring-gold focus:border-gold transition-all duration-220 font-body"
                placeholder="Let&apos;s talk about..."
              />
            </div>
            {errorMessage && (
              <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-gradient-to-br from-ember to-ember2 hover:shadow-lg hover:shadow-ember/30 text-white font-body font-bold py-2.5 px-5 rounded-lg w-full transition-all duration-280 ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default EmailSection;
