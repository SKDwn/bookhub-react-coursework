function About() {
  return (
    <main className="page">
      <section className="about-card">
        <h1>About BookHub</h1>

        <p>
          BookHub is a React JS course project created as a simple digital book
          collection application.
        </p>

        <p>
          The application allows users to browse books, register, login, add new
          books, edit their own books and delete them.
        </p>

        <h2>Main Functionalities</h2>

        <ul>
          <li>React components and reusable UI structure</li>
          <li>Routing with React Router</li>
          <li>Login and register forms</li>
          <li>Authentication with React Context and localStorage</li>
          <li>Protected routes for authenticated users</li>
          <li>REST API requests with json-server</li>
          <li>CRUD operations: create, read, update and delete books</li>
          <li>Search functionality</li>
          <li>GitHub commits for every main development state</li>
        </ul>

        <h2>Technologies Used</h2>

        <ul>
          <li>React JS</li>
          <li>React Router</li>
          <li>JavaScript</li>
          <li>CSS</li>
          <li>json-server</li>
          <li>Git and GitHub</li>
        </ul>
      </section>
    </main>
  );
}

export default About;