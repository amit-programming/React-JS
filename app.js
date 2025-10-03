//   <script>
//       const heading = document.createElement("h1");
//       heading.innerHTML = "Hello Amit from Javascript";

//       const root = document.getElementById("root");
//       root.appendChild(heading);
//     </script>

const heading = React.createElement("h1", {}, "Hello Amit from React!");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);

/***
 * <div id="parent">
 *      <div id="child">
 *          <h1
 *
 *
 *
 *
 *
 *
 */
