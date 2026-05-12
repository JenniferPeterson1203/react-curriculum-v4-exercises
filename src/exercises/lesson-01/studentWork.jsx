//Lesson-01 Introduction to React
//Exercise: Build an "About Me" Component in this file

export default function StudentWork() {
  //add variables here
  const name = 'Jennifer Peterson';
  const age = 36;
  const hobbies = ['traveling', 'eating', 'sleeping'];
  return (
    <div>
      {/* add JSX here */}
      <h1>About {name}</h1>
      <p>
        My name is {name} and I am {age} years old. I am a programming and
        software engineering major at Laguardia Community College and upon
        graduation, I plan to become a software developer with a focus on
        cybersecurity.
      </p>

      <p>
        My hobbies include:{' '}
        {hobbies.map((hobby) => (
          <li>{hobby}</li>
        ))}
      </p>
    </div>
  );
}
