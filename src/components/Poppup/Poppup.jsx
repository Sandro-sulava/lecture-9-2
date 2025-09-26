import { useEffect, useState } from "react";

const Poppup = () => {
  //   useEffect(function () {
  //     console.log("Hello from poppup");
  //     return () => {
  //       console.log("Hello from dead components");
  //     };
  //   }, []);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setLoading(false);
        console.log(data);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Fetched data</h2>
      <ul>
        {data.map((eachElement) => (
          <li>
            <p>id : {eachElement.id}</p>
            <p>Title : {eachElement.title}</p>
            <p>Body : {eachElement.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Poppup;
