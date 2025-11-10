import { useState } from "react";
import { useFormik } from 'formik';

export default function CommentsForm({ addNewComment }) {

    const validate = values => {
        const errors = {};
        if (!values.username) {
            errors.username = 'Required';
        }
        // } else if (values.firstName.length > 15) {
        //     errors.firstName = 'Must be 15 characters or less';
        // }

        // if (!values.lastName) {
        //     errors.lastName = 'Required';
        // } else if (values.lastName.length > 20) {
        //     errors.lastName = 'Must be 20 characters or less';
        // }

        // if (!values.email) {
        //     errors.email = 'Required';
        // } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
        //     errors.email = 'Invalid email address';
        // }

        return errors;
    };

    // let [formData, setFormData] = useState({
    //     username: "",
    //     remarks: "",
    //     rating: 5,

    // });

    const formik = useFormik({
        initialValues: {
            username: "",
            remarks: "",
            rating: 5,
        },
        validate,
        onSubmit: (values, { resetForm }) => {
            addNewComment(values);
            console.log("Comment Added via Formik");
            resetForm(); //  clears form after submit
        },

    });


    // let handleInputChange = (event) => {
    //     setFormData((currData) => {
    //         return { ...currData, [event.target.name]: event.target.value };
    //     })
    // }

    // let handleSubmit = (event) => {
    //     console.log(formData);
    //     addNewComment(formData);
    //     event.preventDefault();
    //     setFormData({
    //         username: "",
    //         remarks: "",
    //         rating: 5,

    //     })
    // }
    return (
        <div>
            <h4>Give A Review :</h4>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username:  </label>
                <input type="text" placeholder="username" id="username"
                    //  value={formData.username} 
                    name="username"
                    // onChange={handleInputChange}
                    onChange={formik.handleChange}
                    value={formik.values.username} />
                {formik.errors.username ? <div>{formik.errors.username}</div> : null}
                <br />
                <label htmlFor="remarks">Review:  </label>
                <textarea
                    // value={formData.remarks} 
                    name="remarks"
                    id="remarks"
                    placeholder="Comments here"
                    onChange={formik.handleChange}
                    value={formik.values.remarks}
                //  onChange={handleInputChange}
                ></textarea>
                {formik.errors.remarks ? <div>{formik.errors.remarks}</div> : null}
                <br />
                <label htmlFor="rating">Rating:  </label>
                <input type="number" id="rating" placeholder="rating"
                    //  value={formData.rating} 
                    min={1} max={5}
                    //  onChange={handleInputChange}
                    onChange={formik.handleChange}
                    value={formik.values.rating}
                />
                <br />
                {formik.errors.rating ? <div>{formik.errors.rating}</div> : null}


                <button type="submit">Add Comment</button>
            </form>
        </div>
    )
}














import { useFormik } from 'formik';

export default function CommentsForm({ addNewComment }) {

  const validate = (values) => {
    const errors = {};
    if (!values.username) {
      errors.username = 'Required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      username: "",
      remarks: "",
      rating: 5,
    },
    validate,
    onSubmit: (values, { resetForm }) => {
      addNewComment(values);
      console.log("Comment Added via Formik");
      resetForm(); // clears form after submit
    },
  });

  return (
    <div>
      <h4>Give A Review :</h4>
      <form onSubmit={formik.handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input
          type="text"
          placeholder="username"
          id="username"
          name="username"
          onChange={formik.handleChange}
          value={formik.values.username}
        />
        {formik.errors.username ? <div>{formik.errors.username}</div> : null}
        <br />

        <label htmlFor="remarks">Review: </label>
        <textarea
          name="remarks"
          id="remarks"
          placeholder="Comments here"
          onChange={formik.handleChange}
          value={formik.values.remarks}
        ></textarea>
        {formik.errors.remarks ? <div>{formik.errors.remarks}</div> : null}
        <br />

        <label htmlFor="rating">Rating: </label>
        <input
          type="number"
          id="rating"
          placeholder="rating"
          min={1}
          max={5}
          onChange={formik.handleChange}
          value={formik.values.rating}
        />
        {formik.errors.rating ? <div>{formik.errors.rating}</div> : null}
        <br />

        <button type="submit">Add Comment</button>
      </form>
    </div>
  );
}
