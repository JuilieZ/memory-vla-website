export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ea] px-8 py-16 text-[#222]">
      <div className="mx-auto max-w-4xl">
        <p className="mb-8 font-mono text-sm">
          Memory-Centric Robot Learning
        </p>

        <h1 className="mb-8 text-5xl font-semibold leading-tight">
          Memory VLAs with
          <br />
          Long-Term Memory
        </h1>

        <p className="max-w-2xl text-xl leading-relaxed text-gray-700">
          A hierarchical policy that enables robots to remember previous
          observations, retrieve relevant evidence, and act under partial
          observability.
        </p>

        <div className="mt-16 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="mb-4 text-2xl font-semibold">
            How does the policy work?
          </h2>

          <p className="leading-relaxed text-gray-600">
            The high-level policy maintains textual and visual memories,
            predicts the next subtask, and produces an intention that guides
            the low-level VLA.
          </p>
        </div>
      </div>
    </main>
  )
}