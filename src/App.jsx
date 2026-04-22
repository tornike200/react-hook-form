import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm();

  const image = useWatch({
    control,
    name: "image",
  });

  const submit = (data) => {
    console.log(data);
    setIsSuccess(true);
    reset();
  };

  const handleMonkey = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <div className="p-10">
        <form
          className="flex flex-col gap-4 bg-gray-200 w-fit p-10 rounded-2xl shadow-xl shadow-blue-400"
          onSubmit={handleSubmit(submit)}
          autoComplete="off"
        >
          <div>
            <input
              className={`${errors.email ? "border border-red-500" : "border border-white"} bg-white rounded px-4 py-2 outline-0 w-75`}
              placeholder="Email"
              {...register("email", {
                required: true,
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email && <p className="text-red-500 text-[14px]">{errors.email.message}</p>}
          </div>

          <div className="relative">
            <input
              className={`${errors.password ? "border border-red-500" : "border border-white"} bg-white rounded px-4 py-2 outline-0 w-75`}
              type={`${isOpen ? "text" : "password"}`}
              placeholder="password"
              {...register("password", {
                required: true,
                validate: {
                  minLength: (v) => v.length >= 8 || "Password must be at least 8 characters",
                  uppercase: (v) => /[A-Z]/.test(v) || "Include at least one uppercase letter",
                  number: (v) => /[0-9]/.test(v) || "Include at least one number",
                  specialChar: (v) =>
                    /[@$!%*?&]/.test(v) || "Include at least one special character (@$!%*?&)",
                },
              })}
            />
            {errors.password && (
              <p className="text-red-500 text-[14px]">{errors.password.message}</p>
            )}

            <span
              className="cursor-pointer absolute right-3.75 top-1 text-2xl"
              onClick={handleMonkey}
            >
              {isOpen ? "🫢" : "🫣"}
            </span>
          </div>

          <div>
            <label
              className={`uppercase ${errors.image ? "text-red-500" : "text-green-600"}  font-semibold cursor-pointer text-2xl hover:bg-green-200 pr-4 py-1 rounded`}
              htmlFor="image"
            >
              👨‍🦱upload image
            </label>
            <input
              className={`bg-white rounded py-2 px-2 w-60 file:bg-red-200 file:px-4 file:py-2 file:rounded`}
              type="file"
              id="image"
              hidden
              {...register("image", { required: true })}
            />
          </div>

          <div
            className={`${errors.image ? "border border-red-500" : "border border-gray-400"} w-20 h-20 overflow-hidden bg-gray-400 rounded-[50%] flex items-center justify-center`}
          >
            {image?.[0] && (
              <img className=" w-20 h-20" src={URL.createObjectURL(image[0])} alt="profile image" />
            )}
          </div>

          <div>
            <button className="px-4 py-2 bg-green-600 text-white font-semibold rounded">
              submit
            </button>
          </div>
        </form>

        <p className="text-green-500 font-bold text-2xl mt-10">
          {isSuccess && "Form submitted successfully!!!"}
        </p>
      </div>
    </>
  );
}

export default App;
