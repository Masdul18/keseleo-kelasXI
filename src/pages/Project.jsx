import { PROJECTS } from "../data";

function Project() {
  return (
    <div className="page-container">
      <h1 className="page-title">Proyek Saya</h1>
      <p className="page-subtitle">
        Kumpulan proyek yang telah saya kerjakan selama Kelas XI
      </p>

      {/* Project Grid - WAJIB menggunakan .map() */}
      <div className="project-grid">
        {PROJECTS.map((project) => (
          <div key={project.id} className="project-card">
            {/* Project Image - Tampilkan jika ada */}
            {project.projectImage && (
              <div className="project-image-container">
                <img
                  src={project.projectImage}
                  alt={project.title}
                  className="project-image"
                />
              </div>
            )}

            <div className="project-content">
              <div className="project-header">
                <a
                  href={project.link}
                  target="_blank"
                  className="project-title"
                >
                  {project.title}
                </a>
                <span className="project-semester">{project.semester}</span>
              </div>

              <p className="project-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
