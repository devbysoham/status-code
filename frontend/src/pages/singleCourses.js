import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';

function SingleCourses() {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    console.log(id);
    // 
    const fetchCourse = async () => {
      try {
        const response = await API.get(`/courses/${id}`);
        setCourse(response.data);
        setLoading(false);
        console.log(response.data);
        
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch course');
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) return <div className="text-center p-4">Loading...</div>;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;
  if (!course) return <div className="text-center p-4">Course not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <div className="bg-white shadow-lg rounded-lg p-6">
        {/* Provider Information */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Provider Information</h2>
          <p className="text-gray-700 text-lg">{course.provider}</p>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-700">{course.description}</p>
        </div>

        {/* Course Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold text-lg mb-2">Course Details</h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium">Duration: </span>
                <span className="text-gray-700">{course.duration}</span>
              </div>
              <div>
                <span className="font-medium">Stipend: </span>
                <span className="text-gray-700">{course.stipend}</span>
              </div>
              <div>
                <span className="font-medium">Required Qualification: </span>
                <span className="text-gray-700">{course.qualification}</span>
              </div>
              <div>
                <span className="font-medium">Location: </span>
                <span className="text-gray-700">{course.location}</span>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Contact Information</h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium">Phone: </span>
                <span className="text-gray-700">{course.phone}</span>
              </div>
              <div>
                <span className="font-medium">Email: </span>
                <span className="text-gray-700">{course.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Disability Support */}
        <div>
          <h3 className="font-semibold text-lg mb-2">Supported Disabilities</h3>
          <div className="flex flex-wrap gap-2">
            {course.disability_support?.map((disability) => (
              <span 
                key={disability}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {disability}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SingleCourses;
