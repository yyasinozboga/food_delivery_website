import React, { useState } from "react";
import {
  useGetRestaurant,
  useUpdateRestaurant,
} from "../../../service/restaurant";

type TimeProps = {
  day: string;
  from: string;
  to: string;
  isEdit: boolean;
};

const WorkingHours = () => {
  const { isPending, error, restaurant } = useGetRestaurant();
  const { mutate } = useUpdateRestaurant();
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.target as HTMLFormElement);

    const dayValues = formData.getAll("day").map((v) => String(v));
    const fromValues = formData.getAll("from").map((v) => String(v));
    const toValues = formData.getAll("to").map((v) => String(v));

    const workingHours = new Array(7).fill(0).map((_, i) => ({
      day: dayValues[i],
      hours: fromValues[i] + " - " + toValues[i],
    }));

    mutate({ about: { working_hours: workingHours } });

    setIsEdit(false);
  };

  return (
    <div className="mx-auto">
      {isPending ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error.message}</h1>
      ) : (
        restaurant &&
        restaurant.data && (
          <div className="w-lg">
            <div className="flex justify-between items-center">
              <h1 className="font-medium text-xl">Weekly Program</h1>

              <button
                onClick={() => setIsEdit(true)}
                className="font-medium border border-dark-gray rounded-full p-1 px-8 hover:cursor-pointer"
              >
                Edit
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="rounded-xl border border-dark-gray grid grid-col-1 divide-dark-gray divide-y my-5">
                {restaurant.data.about?.working_hours
                  ? restaurant.data.about?.working_hours?.map(
                      ({ day, hours }, i) => (
                        <Time
                          key={i}
                          day={day}
                          from={hours === "" ? "" : hours.split(" - ")[0]}
                          to={hours === "" ? "" : hours.split(" - ")[1]}
                          isEdit={isEdit}
                        />
                      )
                    )
                  : days.map((day, i) => (
                      <Time key={i} day={day} from="" to="" isEdit={isEdit} />
                    ))}
              </div>

              {isEdit && (
                <div className="flex gap-3 justify-end">
                  <button
                    onClick={() => setIsEdit(false)}
                    className="border rounded-xl p-2 px-5 hover:cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="border border-primary rounded-xl p-2 px-5 text-primary hover:cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              )}
            </form>
          </div>
        )
      )}
    </div>
  );
};

export default WorkingHours;

const Time: React.FC<TimeProps> = ({ day, from, to, isEdit }) => (
  <div className="flex items-center justify-between p-4">
    <input name="day" type="text" defaultValue={day} readOnly />

    {isEdit ? (
      <div className="flex items-center gap-5">
        <input
          name="from"
          aria-label="Time"
          type="time"
          defaultValue={from.slice(0, 5)}
        />
        <span>-</span>
        <input
          name="to"
          aria-label="Time"
          type="time"
          defaultValue={to.slice(0, 5)}
        />
      </div>
    ) : (
      <p>{from !== "" && to !== "" ? `${from} - ${to}` : "Closed"}</p>
    )}
  </div>
);
