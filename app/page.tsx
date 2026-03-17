import EventCard from "@/components/EventCard";
import ExploreBttn from "@/components/ExploreBttn";
import events from "@/lib/constants";

const Home = async () => {
  return (
    <section>
      <h1 className="text-center mt-10">
        The Hub for Every Dev <br /> Event You Don't Miss
      </h1>
      <p className="text-center mt-5">
        Hacktathons, Meetups, and Conferences all in one place.
      </p>
      <ExploreBttn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title}>
              <EventCard {...event} />{" "}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Home;
