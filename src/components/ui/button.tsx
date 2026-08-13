export const Button = ({
  variant,
  text,
}: {
  variant: "default" | "outline";
  text: string;
}) => {
  if (variant === "default") {
    return (
      <div className="group relative w-fit mx-auto">
        <button className=" uppercase text-xl font-sans bg-white group-hover:bg-primary text-black py-2 px-6 w-fit mx-auto cursor-pointer">
          {text}
        </button>
        <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -bottom-2 -right-2 w-fit bg-transparent z-[-1] cursor-pointer">
          {text}
        </div>
        <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -top-2 -left-2 w-fit bg-transparent z-1 cursor-pointer">
          {text}
        </div>
      </div>
    );
  } else {
    return (
      <div className="group relative w-fit mx-auto">
        <button className="uppercase text-xl font-sans bg-transparent border-2 border-white text-white py-2 px-6 w-fit mx-auto cursor-pointer">
          {text}
        </button>
        <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -bottom-2 -right-2 w-fit bg-transparent z-[-1] cursor-pointer">
          {text}
        </div>
        <div className="group-hover:block hidden text-transparent text-xl py-2 px-6 font-sans border-2 border-white absolute -top-2 -left-2 w-fit bg-transparent z-1 cursor-pointer">
          {text}
        </div>
      </div>
    );
  }
};
