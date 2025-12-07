type address_details = {
  type: string;
  name: string;
  label: string;
  value:
    | string
    | {
        code: string;
        tel: string;
      };
}[];

export const address_details: address_details = [
  {
    type: "text",
    name: "apartment",
    label: "Apartment",
    value: "",
  },
  {
    type: "text",
    name: "flat",
    label: "Flat",
    value: "",
  },
  {
    type: "text",
    name: "floor",
    label: "Floor",
    value: "",
  },
  {
    type: "text",
    name: "company",
    label: "Company",
    value: "",
  },
  {
    type: "tel",
    name: "phone",
    label: "Phone Number",
    value: {
      code: "",
      tel: "",
    },
  },
  {
    type: "text",
    name: "note",
    label: "",
    value: "",
  },
];
