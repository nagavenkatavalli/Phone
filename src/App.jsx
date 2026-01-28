import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "./App.css";

const title = "react";

const welcome = {
  greetings: "hey",
  title: "React",
};

function getTitle(t) {
  return t;
}

const list = [
  {
    title: "React",
    url: "https://react.dev/",
    author: "Jordan Walke",
    num_comments: 3,
    points: 4,
    objectID: 0,
  },
  {
    title: "Redux",
    url: "https://redux.js.org/",
    author: "Dan Abramov, Andrew Clark",
    num_comments: 2,
    points: 5,
    objectID: 1,
  },
];

function App() {
  const itemss = list.map(function (item) {
    if (item.title === "React") return "reacted";
    if (item.title === "Redux") return "reduxed";
    return item.title;
  });

  console.log(itemss);

  return (
    <>
      <div>
        <h1>hello {getTitle("naga")}</h1>

        <h1>Hello {title}</h1>
        <h2>
          {welcome.greetings} {welcome.title}
        </h2>

        <label htmlFor="search">Search: </label>
        <input id="search" type="text" />

        {/* Show result on UI */}
        <h3>Mapped output:</h3>
        <ul>
          {itemss.map((text, index) => (
            <li key={index}>{text}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
