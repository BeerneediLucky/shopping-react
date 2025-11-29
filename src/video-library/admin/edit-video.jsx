
import { useEffect, useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import React from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

export function EditVideo(){

    const params = useParams();
    const navigate = useNavigate();

    // eslint-disable-next-line no-undef, no-unused-vars
    const [video, setVideo] = useState({title:null, url:null, description:null, likes:0, dislikes:0, views:0, comments:0, category_id:0});
    const [categories, setCategories] = useState([{category_id:0, category_name:''}]);

    function LoadVideo() {
        axios.get(`http://localhost:4400/videos/${params.id}`)
        .then(response => {
            setVideo(response.data);
        })
    }

    function LoadCategories(){
        axios.get('http://localhost:4400/categories')
        .then(response => { 
            response.data.unshift({category_id:-1, category_name:"--Select Category--"});
            setCategories(response.data);
        })
    }

    useEffect(() => {
        LoadVideo();
        LoadCategories();
    }, [])

    const formik =useFormik({
        initialValues: {
            title: video.title,
            url: video.url,
            description: video.description,
            likes: video.likes,
            dislikes: video.dislikes,
            views: video.views,
            comments: video.comments,
            category_id: video.category_id
        },
        onSubmit: (values) => {
            axios.put(`http://localhost:4400/videos/${params.id}`, values);
            alert("Video Updated Successfully");
            navigate('/admin-dashboard');
        },
        enableReinitialize  : true
    })

    return (
        <div>
            <h2> Edit Video </h2>
            <form onSubmit={formik.handleSubmit}>
                <dl className="row w-60">
                    <dt className="col-sm-3  ">Title</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" value={formik.values.title} onChange={formik.handleChange} name="title" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Description</dt>
                    <dd className="col-sm-9 mb-3"><input type="text" value={formik.values.description} onChange={formik.handleChange} name="description" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">URL</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" value={formik.values.url} onChange={formik.handleChange} name="url" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Views</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" value={formik.values.views} onChange={formik.handleChange} name="views" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Likes</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" value={formik.values.likes} onChange={formik.handleChange} name="likes" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3 ">Dislikes</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="number" value={formik.values.dislikes} onChange={formik.handleChange} name="dislikes" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3 ">Comments</dt>
                    <dd className="col-sm-9 mb-3">
                        <input type="text" value={formik.values.comments} onChange={formik.handleChange} name="comments" className="form-control"/>
                    </dd>

                    <dt className="col-sm-3  ">Category</dt>
                    <dd className="col-sm-9 mb-4">
                        <select name="category_id" value={formik.values.category_id} onChange={formik.handleChange} className="form-select">
                        {
                            categories.map(category=> (
                            <option value={category.category_id} key={category.category_id}> {category.category_name.toUpperCase()}</option>
                        ))}
                        </select>
                    </dd>
                    </dl>
                    <button type="submit" className="btn btn-success"> Save </button>
                    <Link to="/admin-dashboard" className="btn btn-warning mx-2"> Cancel </Link>  
            </form>
        </div>
    )
}