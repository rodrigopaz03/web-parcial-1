import EpisodeForm from "./_components/episodeForm";
import EpidodesList from "./_components/episodesList";
import Favorites from "./_components/favorites";


export default function Page() {
  return (
    <main className="h-screen grid grid-cols-3 gap-4 p-4">
      <section className="col-span-2 border p-4">
        <h2 className="font-bold mb-2">RICKY Y MORTYS'S EPISODES</h2>
          <EpidodesList />
      </section>

      <div className="flex flex-col gap-4">
        <section className="border p-4 flex-1">
          <h2 className="font-bold mb-2">FAVORITES</h2>
          <Favorites/>
        </section>

        <section className="border p-4 flex-1">
          <h2 className="font-bold mb-2">CREATE EPISODE</h2>
          <EpisodeForm />
        </section>
      </div>
    </main>
  )
}