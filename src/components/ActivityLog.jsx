
import { useEffect, useState } from "react";
import { mockApi } from "../services/mockApi";

function ActivityLog() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadActivities = async () => {
      try {
        const data = await mockApi.getActivities();
        setActivities(data);
      } catch {
        setError("Could not load activity history.");
      } finally {
        setLoading(false);
      }
    };

    loadActivities();
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case "registration":
        return "🎟️";
      case "club":
        return "🏛️";
      case "event":
        return "📅";
      default:
        return "📌";
    }
  };

  return (
    <div className="admin-panel">
      <h2>📋 Activity Log</h2>
      <p>Recent actions performed in ClubSphere.</p>

      {loading && <p>Loading activity history...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && activities.length === 0 && (
        <p>No activities recorded yet. Start managing societies and events to see activity here.</p>
      )}

      {!loading && activities.length > 0 && (
        <div className="admin-list">
          {activities.map((activity) => (
            <div className="admin-list-item" key={activity.id}>
              <div className="admin-item-info">
                <span className="admin-item-icon">
                  {getIcon(activity.type)}
                </span>

                <div>
                  <h3>{activity.action}</h3>
                  <p>{activity.details}</p>
                  <small>
                    {new Date(activity.date).toLocaleString()}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ActivityLog;
