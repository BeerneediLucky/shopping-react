import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function AddVideo(){

    const [categories, setCategories] = useState([{category_id:0, category_name:''}]);

    const navigate = useNavigate();

    function LoadCategories(){
        axios.get('http://localhost:4400/categories')
        .then(response => {
            response.data.unshift({category_id:-1, category_name:"--Select Category--"});
            setCategories(response.data);
        })
    }
    useEffect(()=>{
        LoadCategories();
    },[])

    const formik = useFormik({
        initialValues: {title:null, url:null, description:null, likes:0, dislikes:0, views:0, comments:0, category_id:0},
        onSubmit: (videos)=> {
            axios.post('http://localhost:4400/videos', videos);
            alert("Video Added Successfully");
            navigate('/admin-dashboard');
        }

    })

    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <div className="form-row w-50">
                    <h2 className="mb-4 fw-bold">Add New Video</h2>
                    <dl className="row w-60">
                    <dt className="col-sm-3  ">Title</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" onChange={formik.handleChange} name="title" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Description</dt>
                    <dd className="col-sm-9 mb-3"><input type="text" onChange={formik.handleChange} name="description" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">URL</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" onChange={formik.handleChange} name="url" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Views</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" onChange={formik.handleChange} name="views" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Likes</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" onChange={formik.handleChange} name="likes" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3 ">Dislikes</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" onChange={formik.handleChange} name="dislikes" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3 ">Comments</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" onChange={formik.handleChange} name="comments" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Category</dt>
                    <dd className="col-sm-9 mb-4">
                        <select name="category_id" onChange={formik.handleChange} className="form-select">
                        {
                            categories.map(category=> (
                            <option value={category.category_id} key={category.category_id}> {category.category_name.toUpperCase()}</option>
                        ))}
                        </select>
                    </dd>
                    </dl>
                    <button type="submit" className="btn btn-warning"> Add Video </button>
                </div>
            </form>
        </div>
  );
}