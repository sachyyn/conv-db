"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockConversations, mockDatabases, mockInsights, mockUser } from "@/lib/mock-data"
import { PlusIcon, LineChart, Download, Settings, ChevronRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Logo } from "@/components/logo"

export default function HomePage() {
  const router = useRouter()
  const [conversations] = useState(mockConversations)
  const [databases] = useState(mockDatabases)
  const [insights] = useState(mockInsights)

  return (
    <div className="flex min-h-screen flex-col bg-apple-gray6 dark:bg-apple-bg-dark">
      <Header />
      <main className="flex-1 p-8 md:p-12">
        <div className="mx-auto max-w-7xl">
          {/* Welcome Section */}
          <div className="mb-16 text-center">
            <h1 className="mb-3 text-[34px] font-semibold tracking-tight">Welcome back, {mockUser.name}!</h1>
            <p className="mb-6 text-[17px] text-apple-gray dark:text-apple-dark-gray">
              Empower your data conversations with AI-driven insights
            </p>
            <Button size="lg" onClick={() => router.push("/chat")}>
              <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
              Start New Chat
            </Button>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Recent Conversations Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[17px]">Recent Conversations</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-1">
                  {conversations.length > 0 ? (
                    conversations.slice(0, 3).map((conversation) => ( // Limit displayed items
                      <Link key={conversation.id} href={`/chat/${conversation.id}`} className="block">
                        <div className="group flex items-center justify-between rounded-apple-sm p-3 hover:bg-apple-gray5/60 dark:hover:bg-apple-dark-gray5/60">
                          <div>
                            <h3 className="text-[15px] font-medium">{conversation.title}</h3>
                            <p className="text-xs text-apple-gray dark:text-apple-dark-gray">
                              {conversation.createdAt.toLocaleString(undefined, {
                                timeStyle: "short",
                                dateStyle: "medium",
                              })}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-apple-gray opacity-0 transition-opacity group-hover:opacity-100 dark:text-apple-dark-gray" />
                        </div>
                      </Link>
                    ))
                  ) : (
                    <p className="px-3 py-2 text-[15px] text-apple-gray dark:text-apple-dark-gray">No recent conversations</p>
                  )}
                  {conversations.length > 3 && (
                     <div className="pt-2 text-center">
                        <Link href="/conversations" className="text-sm text-apple-blue hover:underline dark:text-apple-dark-blue">
                          View All
                        </Link>
                     </div>
                   )}
                </div>
              </CardContent>
            </Card>

            {/* Active Connections Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[17px]">Active Connections</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {databases.map((db) => (
                    <div
                      key={db.id}
                      className="flex items-center justify-between rounded-apple-sm p-3"
                    >
                      <div className="flex items-center gap-3">
                        <Logo width={20} height={20} className="text-apple-blue dark:text-apple-dark-blue" />
                        <div>
                          <h3 className="text-[15px] font-medium">{db.name}</h3>
                          <p className="text-xs text-apple-gray dark:text-apple-dark-gray">{db.type}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          db.status === "active"
                            ? "bg-apple-green/10 text-apple-green dark:bg-apple-dark-green/10 dark:text-apple-dark-green"
                            : db.status === "testing"
                              ? "bg-apple-orange/10 text-apple-orange dark:bg-apple-dark-orange/10 dark:text-apple-dark-orange"
                              : "bg-apple-red/10 text-apple-red dark:bg-apple-dark-red/10 dark:text-apple-dark-red"
                        }`}
                      >
                        {db.status === "active" ? "Active" : db.status === "testing" ? "Testing" : "Error"}
                      </span>
                    </div>
                  ))}
                   <div className="pt-2 text-center">
                     <Link href="/connections" className="text-sm text-apple-blue hover:underline dark:text-apple-dark-blue">
                       Manage Connections
                     </Link>
                   </div>
                </div>
              </CardContent>
            </Card>

            {/* Saved Insights Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-[17px]">Saved Insights</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                {insights.length > 0 ? (
                  <div className="space-y-4">
                    {insights.slice(0, 1).map((insight) => ( // Show only one prominent insight preview
                      <Link key={insight.id} href={`/insights/${insight.id}`} className="group block">
                        <div className="mb-2 aspect-video rounded-apple-sm bg-apple-gray6 dark:bg-apple-dark-gray5">
                           <div className="flex h-full items-center justify-center text-sm text-apple-gray dark:text-apple-dark-gray">
                            Chart Preview Area
                          </div>
                        </div>
                        <h3 className="text-[15px] font-medium group-hover:text-apple-blue dark:group-hover:text-apple-dark-blue">{insight.title}</h3>
                        <p className="text-xs text-apple-gray dark:text-apple-dark-gray">{insight.description}</p>
                      </Link>
                    ))}
                    <div className="pt-2 text-center">
                      <Link href="/insights" className="text-sm text-apple-blue hover:underline dark:text-apple-dark-blue">
                       View All Insights
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="flex min-h-[150px] flex-col items-center justify-center p-4 text-center">
                     <LineChart className="mb-2 h-8 w-8 text-apple-gray dark:text-apple-dark-gray" strokeWidth={1} />
                    <p className="text-[15px] text-apple-gray dark:text-apple-dark-gray">No saved insights yet.</p>
                     <Button variant="link" size="sm" className="mt-1">Create Insight</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions Section */}
          <div className="mt-12 rounded-apple-lg bg-white p-6 dark:bg-apple-dark-gray6">
             <h2 className="mb-4 text-[17px] font-semibold">Quick Actions</h2>
             <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
               <Link href="/connections/new">
                 <Button variant="secondary" className="h-auto w-full flex-col items-start justify-start gap-1 p-3 text-left">
                   <PlusIcon className="mb-1 h-5 w-5" strokeWidth={1.5} />
                   <span className="text-[15px] font-medium">Connect Database</span>
                 </Button>
               </Link>
               <Link href="/insights">
                 <Button variant="secondary" className="h-auto w-full flex-col items-start justify-start gap-1 p-3 text-left">
                   <LineChart className="mb-1 h-5 w-5" strokeWidth={1.5} />
                   <span className="text-[15px] font-medium">View Trends</span>
                 </Button>
               </Link>
               <Link href="/reports">
                 <Button variant="secondary" className="h-auto w-full flex-col items-start justify-start gap-1 p-3 text-left">
                   <Download className="mb-1 h-5 w-5" strokeWidth={1.5} />
                   <span className="text-[15px] font-medium">Download Report</span>
                 </Button>
               </Link>
               <Link href="/settings">
                 <Button variant="secondary" className="h-auto w-full flex-col items-start justify-start gap-1 p-3 text-left">
                   <Settings className="mb-1 h-5 w-5" strokeWidth={1.5} />
                   <span className="text-[15px] font-medium">Settings</span>
                 </Button>
               </Link>
             </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="border-t border-apple-separator-light py-6 text-center text-xs text-apple-gray dark:border-apple-separator-dark dark:text-apple-dark-gray">
        © {new Date().getFullYear()} ConvDB. All rights reserved.
      </footer>
    </div>
  )
}
