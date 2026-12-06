import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { DollarSign, ImagePlus, Music2, Users } from "lucide-react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../../provider/AuthProvider";
import "./AddClass.css";

const imageHostingToken = import.meta.env.VITE__Image_Upload_token;
const imageHostingUrl = `https://api.imgbb.com/1/upload?key=${imageHostingToken}`;

const AddClass = () => {
  const { user } = useContext(AuthContext);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm();
  const selectedImage = watch("image")?.[0];
  const [imagePreview, setImagePreview] = useState("");

  useEffect(() => {
    if (!selectedImage) {
      setImagePreview("");
      return undefined;
    }
    const previewUrl = URL.createObjectURL(selectedImage);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [selectedImage]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("image", data.image[0]);
      const imageResponse = await fetch(imageHostingUrl, { method: "POST", body: formData });
      const imageResult = await imageResponse.json();
      if (!imageResponse.ok || !imageResult.success) throw new Error("The class image could not be uploaded. Please try again.");

      const newClass = {
        name: data.name.trim(),
        price: Number(data.price),
        seats: Number(data.seats),
        image: imageResult.data.display_url,
        instructor: user?.displayName || "",
        email: user?.email || "",
      };
      const response = await fetch("https://summer-camp-school-server-project-ab-ohi.vercel.app/classes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newClass),
      });
      const result = await response.json();
      if (!response.ok || !result.insertedId) throw new Error(result.message || "The class could not be added. Please try again.");

      reset();
      await Swal.fire({ icon: "success", title: "Class submitted", text: "Your new class has been added successfully.", confirmButtonColor: "#345b9d" });
    } catch (error) {
      Swal.fire({ icon: "error", title: "Could not add class", text: error.message, confirmButtonColor: "#345b9d" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="add-class-page">
      <header className="add-class-heading">
        <div className="add-class-heading-icon"><Music2 size={22} /></div>
        <div>
          <span>INSTRUCTOR WORKSPACE</span>
          <h2>Add a new class</h2>
          <p>Share a new way for students to learn and enjoy music.</p>
        </div>
      </header>

      <form className="add-class-form" onSubmit={handleSubmit(onSubmit)}>
        <div className="add-class-form-title">
          <div><h3>Class details</h3><p>Fill in the information students will see.</p></div>
          <span><i /> Required fields</span>
        </div>

        <div className="add-class-fields">
          <div className="add-class-field">
            <label htmlFor="class-name">Class name <b>*</b></label>
            <input id="class-name" type="text" placeholder="e.g. Beginner Guitar" maxLength={120} {...register("name", { required: "Enter a class name." })} />
            {errors.name && <small>{errors.name.message}</small>}
          </div>

          <div className="add-class-field">
            <label htmlFor="class-image">Class image <b>*</b></label>
            <div className={`add-class-image-picker${imagePreview ? " has-preview" : ""}`}>
              {imagePreview ? <img className="add-class-image-preview" src={imagePreview} alt="Selected class preview" /> : <div className="add-class-image-placeholder"><ImagePlus size={21} /><span>Image preview will appear here</span></div>}
              <div className="add-class-image-details">
                <strong>{selectedImage?.name || "Choose a class image"}</strong>
                <span>{selectedImage ? `${(selectedImage.size / 1024 / 1024).toFixed(2)} MB` : "JPG, PNG, or WEBP"}</span>
              </div>
              <label className="add-class-image-button" htmlFor="class-image">{selectedImage ? "Change image" : "Select image"}</label>
              <input className="add-class-image-input" id="class-image" type="file" accept="image/*" aria-label="Select class image" {...register("image", { required: "Choose an image for your class." })} />
            </div>
            {errors.image && <small>{errors.image.message}</small>}
          </div>

          <div className="add-class-field">
            <label htmlFor="class-instructor">Instructor</label>
            <input id="class-instructor" type="text" value={user?.displayName || ""} readOnly />
          </div>

          <div className="add-class-field">
            <label htmlFor="class-email">Instructor email</label>
            <input id="class-email" type="email" value={user?.email || ""} readOnly />
          </div>

          <div className="add-class-field">
            <label htmlFor="class-seats">Available seats <b>*</b></label>
            <div className="add-class-input-icon"><Users size={17} /><input id="class-seats" type="number" min="1" step="1" placeholder="e.g. 20" {...register("seats", { required: "Enter the number of available seats.", min: { value: 1, message: "Seats must be at least 1." } })} /></div>
            {errors.seats && <small>{errors.seats.message}</small>}
          </div>

          <div className="add-class-field">
            <label htmlFor="class-price">Price per student <b>*</b></label>
            <div className="add-class-input-icon"><DollarSign size={17} /><input id="class-price" type="number" min="0" step="0.01" placeholder="e.g. 80" {...register("price", { required: "Enter the class price.", min: { value: 0, message: "Price cannot be negative." } })} /></div>
            {errors.price && <small>{errors.price.message}</small>}
          </div>
        </div>

        <div className="add-class-form-footer">
          <p>Your class will be available to students after submission.</p>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit class"}<span aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddClass;
