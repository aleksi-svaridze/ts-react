// import Variables from "./components/Variables";

import Button from "./components/Button";

function App() {
  return (
    <div className="container mx-auto">
      <h1 className="text-blue-600 font-bold text-center py-10 text-2xl">
        Typescript for reactjs
      </h1>
      {/* <Variables /> */}
      <Button
        backgroundColor="blue"
        color="white"
        padding="10px 20px 20px 10px"
      />
    </div>
  );
}

export default App;
