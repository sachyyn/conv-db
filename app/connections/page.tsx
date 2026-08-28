"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { mockDatabases } from "@/lib/mock-data"
import { Plus, Trash2, RefreshCw, Database as DatabaseIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import type { Database as DatabaseType } from "@/types"

export default function ConnectionsPage() {
  const router = useRouter()
  const [databases, setDatabases] = useState<DatabaseType[]>(mockDatabases)

  const handleDeleteDatabase = (id: string) => {
    // Add confirmation logic here in a real app
    setDatabases(databases.filter((db) => db.id !== id))
  }

  return (
    <div className="flex min-h-screen flex-col bg-apple-gray6 dark:bg-apple-bg-dark">
      <Header />
      <main className="flex-1 px-4 py-8 md:px-8 md:py-12">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-[20px] font-semibold tracking-tight md:text-[22px]">Database Connections</h1>
            <Button size="default" onClick={() => router.push("/connections/new")}>
              <Plus className="-ml-0.5 mr-1.5 h-4 w-4" strokeWidth={2} /> Add Connection
            </Button>
          </div>

          {databases.length > 0 ? (
            <div className="overflow-hidden rounded-apple-lg bg-white dark:bg-apple-dark-gray6">
              {databases.map((db) => (
                <div
                  key={db.id}
                  className="group flex flex-col gap-2 border-b border-apple-separator-light px-4 py-3 last:border-b-0 hover:bg-apple-gray6/50 dark:border-apple-separator-dark dark:hover:bg-apple-dark-gray5/50 md:flex-row md:items-center md:justify-between md:gap-3 md:px-5"
                >
                  <div className="flex flex-1 items-center gap-3">
                    <DatabaseIcon className="h-5 w-5 flex-shrink-0 text-apple-blue dark:text-apple-dark-blue" strokeWidth={1.5} />
                    <div className="flex-1">
                      <h2 className="text-[15px] font-medium">{db.name}</h2>
                      <p className="text-[13px] text-apple-gray dark:text-apple-dark-gray">
                        {db.type} • {db.host}:{db.port} • SSL: {db.ssl ? "On" : "Off"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pl-8 md:pl-0">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        db.status === "active"
                          ? "bg-apple-green/10 text-apple-green dark:bg-apple-dark-green/10 dark:text-apple-dark-green"
                          : db.status === "testing"
                            ? "bg-apple-orange/10 text-apple-orange dark:bg-apple-dark-orange/10 dark:text-apple-dark-orange"
                            : "bg-apple-red/10 text-apple-red dark:bg-apple-dark-red/10 dark:text-apple-dark-red"
                      }`}
                    >
                      {db.status === "active" ? "Active" : db.status === "testing" ? "Testing" : "Error"}
                    </span>
                    <div className="flex gap-1.5 opacity-50 transition-opacity group-hover:opacity-100">
                      <Button variant="secondary" className="h-7 w-7 p-0" title="Test Connection">
                        <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span className="sr-only">Test</span>
                      </Button>
                      <Button
                        variant="secondary"
                        className="h-7 w-7 p-0 text-apple-red hover:bg-apple-red/10 dark:hover:bg-apple-dark-red/10"
                        onClick={() => handleDeleteDatabase(db.id)}
                        title="Remove Connection"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        <span className="sr-only">Remove</span>
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-apple-lg bg-white p-8 text-center dark:bg-apple-dark-gray6">
              <DatabaseIcon className="mb-3 h-10 w-10 text-apple-gray dark:text-apple-dark-gray" strokeWidth={1} />
              <h2 className="mb-1 text-[20px] font-semibold">No Connections Yet</h2>
              <p className="mb-5 max-w-xs text-[15px] text-apple-gray dark:text-apple-dark-gray">
                Add your first database connection to start analyzing your data.
              </p>
              <Button size="default" onClick={() => router.push("/connections/new")}>
                <Plus className="-ml-0.5 mr-1.5 h-4 w-4" strokeWidth={2} /> Add Connection
              </Button>
            </div>
          )}
        </div>
      </main>
      <footer className="border-t border-apple-separator-light py-6 text-center text-xs text-apple-gray dark:border-apple-separator-dark dark:text-apple-dark-gray">
        © {new Date().getFullYear()} ConvDB. All rights reserved.
      </footer>
    </div>
  )
}
