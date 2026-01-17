function Variables() {
  const title: string = "Hello TypeScript";
  const age: number = 25;
  const bool: boolean = true;

  return (
    <div>
      <h1 className="text-xl">
        ცვლდების შექმნისას არ არის აუცილებელი მივუთითოთ ტიპები. ტაიფსკრიპტი ამას
        ხვდება თავად
      </h1>
      <h1>{title}</h1>
      <h3>{age}</h3>
      <p>{bool}</p>
    </div>
  );
}

export default Variables;
