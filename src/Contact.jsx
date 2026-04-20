import React from 'react';
import './Contact.css'
import { useContext } from 'react';
import ModeContext from './ModeContext';

function Contact() {


  const {mode}=useContext(ModeContext);


  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "ee1bb3cc-1625-410d-bd4a-748d0ce21293");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      console.log("Success", res);
      event.target.reset();
    }
  };

  return (
    <>
      <div id='contact' className={`container ${mode ? 'bg-white text-black' : 'bg-[#121212] text-white'} px-4 mx-auto py-30 md:py-60 lg:py-20`}>
        <h4 className='text-center mb-2 text-lg autoShow'>Connect with me</h4>
        <h2 className='text-center text-5xl mb-5 autoShow'>Get in touch</h2>
        <p className='text-center max-w-2xl mx-auto mt-5 mb-12 autoShow'>I'd love to hear from you! If you have any questions, please use the form below.</p>
        <div className={`max-w-[700px] mx-auto px-8 py-6 ${mode?'bg-gray-100':'bg-gray-700'} rounded-lg shadow-lg`}>
          <form onSubmit={onSubmit}>
            <div className="mb-4">
              <label className={`block ${mode?'text-gray-800':'text-white'} mb-1`} htmlFor="name">Your Name</label>
              <input
                className={`w-full px-4 py-2 ${mode?'bg-gray-200':'bg-gray-500'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300`}
                placeholder="Enter your name"
                type="text"
                name="name"
                id="name"
                required
              />
            </div>
            <div className="mb-4">
              <label className={`block ${mode?'text-gray-800':'text-white'} mb-1`} htmlFor="email">Your Email</label>
              <input
                className={`w-full px-4 py-2 ${mode?'bg-gray-200':'bg-gray-500'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300`}
                placeholder="Enter your email"
                name="email"
                id="email"
                type="email"
                required
              />
            </div>
            <div className="mb-4">
              <label className={`block ${mode?'text-gray-800':'text-white'} mb-1`} htmlFor="message">Your Message</label>
              <textarea
                className={`w-full px-4 py-2 ${mode?'bg-gray-200':'bg-gray-500'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-300 transition duration-300`}
                rows="4"
                placeholder="Enter your message"
                name="message"
                id="message"
                required
              ></textarea>
            </div>
            <button
              className="w-full bg-orange-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-orange-400 transition duration-300"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Contact;
