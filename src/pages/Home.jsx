import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import jobs from "../data/jobs";
import useDebounce from "../hooks/useDebounce";
import useThrottle from "../hooks/useThrottle";
import "./Home.css";

const PAGE_SIZE = 6;

function Home({ keyword, location }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef(null);

  // Debounce both inputs — waits 400ms after user stops typing
  const debouncedKeyword = useDebounce(keyword, 400);
  const debouncedLocation = useDebounce(location, 400);

  // Filter jobs based on debounced values
  const filtered = useMemo(() => {
    const kw = debouncedKeyword.toLowerCase();
    const loc = debouncedLocation.toLowerCase();

    return jobs.filter(job => {
      const matchKeyword =
        !kw ||
        job.title.toLowerCase().includes(kw) ||
        job.company.toLowerCase().includes(kw) ||
        job.skills.some(s => s.toLowerCase().includes(kw));

      const matchLocation =
        !loc || job.location.toLowerCase().includes(loc);

      return matchKeyword && matchLocation;
    });
  }, [debouncedKeyword, debouncedLocation]);

  // Reset visible count when search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [debouncedKeyword, debouncedLocation]);

  // Throttled function to load more jobs
  const loadMore = useThrottle(
    useCallback(() => {
      setVisibleCount(prev => {
        if (prev < filtered.length) return prev + PAGE_SIZE;
        return prev;
      });
    }, [filtered.length]),
    300
  );

  // IntersectionObserver — triggers when loader div is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 1.0 }
    );

    const current = loaderRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, [loadMore]);

  const visibleJobs = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="home">
      <div className="home-header">
        {debouncedKeyword || debouncedLocation ? (
          <p className="result-count">
            {filtered.length} job{filtered.length !== 1 ? "s" : ""} found
            {debouncedKeyword && <span> for "<strong>{debouncedKeyword}</strong>"</span>}
            {debouncedLocation && <span> in <strong>{debouncedLocation}</strong></span>}
          </p>
        ) : (
          <p className="result-count">Showing {visibleJobs.length} of {jobs.length} jobs</p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <p>No jobs found for "<strong>{debouncedKeyword}</strong>". Try a different keyword or location.</p>
        </div>
      ) : (
        <>
          <div className="job-grid">
            {visibleJobs.map(job => (
              <div className="job-card" key={job.id}>
                <div className="job-card-top">
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company} · {job.location}</p>
                  </div>
                  <span className={`job-type ${job.type.toLowerCase().replace("-", "")}`}>
                    {job.type}
                  </span>
                </div>
                <div className="job-skills">
                  {job.skills.map(s => (
                    <span className="skill-tag" key={s}>{s}</span>
                  ))}
                </div>
                <div className="job-footer">
                  <span className="job-salary">{job.salary}</span>
                  <button className="apply-btn">Apply</button>
                </div>
              </div>
            ))}
          </div>

          {/* Invisible div at the bottom — scroll trigger */}
          {hasMore && (
            <div ref={loaderRef} className="scroll-loader">
              <span className="loader-dot" /><span className="loader-dot" /><span className="loader-dot" />
            </div>
          )}

          {!hasMore && filtered.length > PAGE_SIZE && (
            <div className="load-more-wrapper">
              <p className="all-loaded">All {filtered.length} jobs loaded</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Home;