import { useState, type SubmitEvent } from 'react';
import Navbar from "~/components/Navbar";
import FileUploader from "~/components/FileUploader";

const Upload = () => {
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText,setStatusText] = useState<string>('');
    const [file,setFile] = useState<File|null>(null);

    const handleSubmit=(e: SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const form = e.currentTarget.closest('form')
        if(!form ) return

        const formData = new FormData(form)
        const companyName = formData.get('company_name')
        const jobTitle = formData.get('job_title')
        const jobDescription = formData.get('job_description')
    }

    const handleFileSelect=(file:File|null) => {
        setFile(file);
    }
    return (
        <main className="bg-[url('/images/bg-main.svg')] bg-cover">
            <Navbar />
            <section className="main-section">
                <div className="page-heading py-16 ">
                    <h1>Smart feedback for your dream Job</h1>
                    {isProcessing?(
                        <>
                            <h2>{statusText}</h2>
                            <img className="w-full" src="/images/resume-scan.gif"  alt="scan-git"/>
                        </>
                    ):(
                        <h2>Drop your resume for an ATS score and improvement tips</h2>
                    )}
                    {!isProcessing && (
                        <form id="upload-form" onSubmit={handleSubmit} className="w-full flex flex-col gap-4 mt-8">
                            <div className="form-div">
                                <label htmlFor="company-name">Company Name</label>
                                <input type="text" name="company-name" placeholder="Company Name" id="company-name"/>
                            </div>
                            <div className="form-div">
                                <label htmlFor="job-title">Job Title</label>
                                <input type="text" name="job-title" placeholder="Job Title" id="job-title"/>
                            </div>
                            <div className="form-div">
                                <label htmlFor="Job-description">Job Description</label>
                                <textarea rows={5} name="job-description" placeholder="Job Description" id="job-description"/>
                            </div>
                            <div className="form-div">
                                <label htmlFor="uploader">Upload Resume</label>
                               <FileUploader onFileSelect={handleFileSelect}/>
                            </div>
                            <button className="primary-button" type="submit">Analyze Resume</button>

                        </form>
                    )}
                </div>
            </section>

        </main>

    )
}
export default Upload
