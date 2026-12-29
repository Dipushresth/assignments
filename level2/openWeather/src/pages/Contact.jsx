function Contact() {
  return (
    <>
      <h1>Contact</h1>
      <form>
        <label>
          Name <input name="name" required />
        </label>
        <label>
          Email <input name="email" type="email" required />
        </label>
        <label>
          Message <textarea name="message" rows="5" required />
        </label>
        <button type="submit">Send message</button>
      </form>
    </>
  );
}

export default Contact;
