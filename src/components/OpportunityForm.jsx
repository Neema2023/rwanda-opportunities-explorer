
import { useState } from "react";
import Button from "./Button";

const initialForm = {
  title: "",
  category: "Workshop",
  city: "Kigali",
  date: "",
  description: "",
  capacity: "20",
  price: "0",
};

function OpportunityForm({ onAddOpportunity, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (!form.description.trim()) newErrors.description = "Description is required.";
    if (!form.city.trim()) newErrors.city = "City is required.";

    if (!form.date || Number.isNaN(Date.parse(form.date))) {
      newErrors.date = "Select a valid date.";
    }

    if (form.capacity.trim() === "" || !Number.isFinite(Number(form.capacity)) || Number(form.capacity) < 0) {
      newErrors.capacity = "Enter capacity of 0 or more.";
    }

    if (form.price.trim() === "" || !Number.isFinite(Number(form.price)) || Number(form.price) < 0) {
      newErrors.price = "Enter a price of 0 or more.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const newOpportunity = {
      ...form,
      id: crypto.randomUUID(),
      title: form.title.trim(),
      description: form.description.trim(),
      capacity: Number(form.capacity),
      availableSeats: Number(form.capacity),
      price: Number(form.price),
      featured: false,
      features: false,
    };

    onAddOpportunity(newOpportunity);
    setForm(initialForm);
    setErrors({});
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100";

  const labelClass = "mb-1 block text-xs font-semibold text-slate-700";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="title" className={labelClass}>Opportunity title *</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter opportunity title"
            className={inputClass}
          />
          {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="formCategory" className={labelClass}>Category *</label>
          <select
            id="formCategory"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            <option>Workshop</option>
            <option>Career Event</option>
            <option>Community Activity</option>
            <option>Short Course</option>
            <option>Training</option>
            <option>Conference</option>
            <option>Hackathon</option>
          </select>
        </div>

        <div>
          <label htmlFor="city" className={labelClass}>City *</label>
          <input
            id="city"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Enter city"
            className={inputClass}
          />
          {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
        </div>

        <div>
          <label htmlFor="date" className={labelClass}>Date *</label>
          <input
            id="date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
        </div>

        <div>
          <label htmlFor="capacity" className={labelClass}>Capacity *</label>
          <input
            id="capacity"
            name="capacity"
            type="number"
            min="0"
            value={form.capacity}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.capacity && <p className="mt-1 text-xs text-red-600">{errors.capacity}</p>}
        </div>

        <div>
          <label htmlFor="price" className={labelClass}>Price (RWF) *</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            value={form.price}
            onChange={handleChange}
            className={inputClass}
          />
          {errors.price && <p className="mt-1 text-xs text-red-600">{errors.price}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className={labelClass}>Description *</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe this opportunity..."
            className={inputClass}
          />
          {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit">
          Create Opportunity
        </Button>
      </div>
    </form>
  );
}

export default OpportunityForm;
