import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import useDebounce from "../hooks/useDebounce";
import useThrottle from "../hooks/useThrottle";
import "./Home.css";

const PAGE_SIZE = 6;

function Home({ keyword, location }) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loaderRef = useRef(null);

  const debouncedKeyword  = useDebounce(keyword, 400);
  const debouncedLocation = useDebounce(location, 400);

  const filtered = useMemo(() => {
    const kw  = debouncedKeyword.toLowerCase();
    const loc = debouncedLocation.toLowerCase();
    return jobs.filter(job => {
      const matchKeyword  = !kw  || job.title.toLowerCase().includes(kw)  || job.company.toLowerCase().includes(kw)  || job.skills.some(s => s.toLowerCase().includes(kw));
      const matchLocation = !loc || job.location.toLowerCase().includes(loc);
      return matchKeyword && matchLocation;
    });
  }, [debouncedKeyword, debouncedLocation]);

  useEffect(() => { setVisibleCount(PAGE_SIZE); }, [debouncedKeyword, debouncedLocation]);

  const loadMore = useThrottle(
    useCallback(() => {
      setVisibleCount(prev => prev < filtered.length ? prev + PAGE_SIZE : prev);
    }, [filtered.length]),
    300
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting) loadMore(); },
      { threshold: 1.0 }
    );
    const el = loaderRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [loadMore]);

  const visibleJobs = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="home">
      <div className="home-header">
        {debouncedKeyword || debouncedLocation ? (
          <p className="result-count">
            {filtered.length} job{filtered.length !== 1 ? "s" : ""} found
            {debouncedKeyword  && <span> for "<strong>{debouncedKeyword}</strong>"</span>}
            {debouncedLocation && <span> in <strong>{debouncedLocation}</strong></span>}
          </p>
        ) : (
          <p className="result-count">Showing {visibleJobs.length} of {jobs.length} jobs</p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="no-results">
          <p>No jobs found. Try different keywords or location.</p>
        </div>
      ) : (
        <>
          <div className="job-grid">
            {visibleJobs.map(job => <JobCard key={job.id} job={job} />)}
          </div>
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