"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Shield, Lock, Zap, Github, Twitter, LucideIcon, ArrowRight, Check } from "lucide-react"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import FlickeringGrid from "@/components/ui/flickering-grid"

interface TechBadgeProps {
  children: React.ReactNode
}

const TechBadge: React.FC<TechBadgeProps> = ({ children }) => (
  <Badge
    variant="secondary"
    className="bg-emerald-50/80 text-emerald-700 hover:bg-emerald-100 transition-colors duration-200 backdrop-blur-sm"
  >
    {children}
  </Badge>
)

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  benefits: string[]
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, benefits }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="group relative h-full border border-emerald-100 bg-white/80 backdrop-blur-sm hover:border-emerald-200 transition-all duration-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-6 flex flex-col h-full">
        <div className="mb-auto">
          <Icon className="h-6 w-6 mb-4 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
          <p className="text-sm leading-relaxed text-gray-600 mb-4">{description}</p>
        </div>
        <AnimatePresence>
          {isHovered && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              {benefits.map((benefit, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center text-sm text-gray-600"
                >
                  <Check className="h-4 w-4 mr-2 text-emerald-500 flex-shrink-0" />
                  {benefit}
                </motion.li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

const MinimalVotegrity: React.FC = () => {
  return (
    <Layout>
      <div className="relative min-h-screen overflow-hidden">

        {/* Content wrapper */}
        <div className="relative">
          {/* Hero Section */}
          <section className="container mx-auto px-4 pt-24 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block"
              >
                <Badge className="mb-6 bg-emerald-100/80 text-emerald-700 hover:bg-emerald-200 transition-colors duration-200 backdrop-blur-sm px-4 py-2">
                  <span className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    Learning Project, 2024
                  </span>
                </Badge>
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-6xl font-light text-gray-900 mb-6 tracking-tight leading-tight"
              >
                Learning Solidity by{' '}
                <span className="text-emerald-600 font-normal">
                  Building a Voting App
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-gray-600 mb-10 leading-relaxed"
              >
                A prototype that keeps votes in an Ethereum smart contract. It was never
                finished or audited, and must not be used for a real election.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center justify-center gap-4"
              >
                <Button
                  className="bg-emerald-600 text-white hover:bg-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 px-8 py-6 text-lg"
                  asChild
                >
                  <Link href="/register" className="flex items-center gap-2">
                    Get Started
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-emerald-200 text-emerald-700 hover:bg-emerald-50 transition-all duration-200 px-8 py-6 text-lg"
                  asChild
                >
                  <Link href="/how-to-vote">How to Vote</Link>
                </Button>
              </motion.div>
            </motion.div>
          </section>

          {/* Features Section */}
          <section className="container mx-auto px-4 py-20">
            <div className="grid gap-8 md:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureCard
                  icon={Shield}
                  title="Votes in a Contract"
                  description="A Solidity contract stores each election and counts its votes"
                  benefits={[
                    'Rejects unknown candidates',
                    'Checks start and end times',
                    'Never audited'
                  ]}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <FeatureCard
                  icon={Lock}
                  title="One Vote per Wallet"
                  description="The contract refuses a second vote from the same address"
                  benefits={[
                    'Votes are not anonymous',
                    'One person can own many wallets',
                    'Login also checks the wallet'
                  ]}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <FeatureCard
                  icon={Zap}
                  title="Owner Approval"
                  description="Voters join with a code, then the election owner approves them"
                  benefits={[
                    'Approval lives in Appwrite',
                    'The contract does not know about it',
                    'Results need a manual tally'
                  ]}
                />
              </motion.div>
            </div>
          </section>

          {/* About & Tech Stack Section */}
          <section className="container mx-auto px-4 py-20 border-t border-gray-100">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <div className="flex items-center gap-6 mb-10">
                <Avatar className="h-20 w-20 ring-4 ring-emerald-100 ring-offset-2">
                  <AvatarImage src="https://github.com/abhisheksharm-3.png" alt="Abhishek Sharma" />
                  <AvatarFallback className="bg-emerald-50 text-emerald-600 text-xl">AS</AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-medium text-gray-900 mb-2">Built by Abhishek Sharma</h2>
                  <div className="flex gap-3 mt-3">
                    <a
                      href="https://github.com/abhisheksharm-3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                      >
                        <Github className="h-5 w-5 mr-2" />
                        GitHub
                      </Button>
                    </a>
                    <a
                      href="https://twitter.com/abhisheks031"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block"
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                      >
                        <Twitter className="h-5 w-5 mr-2" />
                        Twitter
                      </Button>
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-10">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Solidity', 'Hardhat', 'Ethers.js', 'Appwrite'].map((tech) => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">About the Project</h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    I started Votegrity in June 2024 to learn Solidity. Accounts, voter details and candidates
                    are kept in Appwrite, and votes go to a smart contract through MetaMask. The deployed
                    version never fully worked. The README explains what broke and why.
                  </p>
                </div>
              </div>
            </motion.div>
          </section>
        </div>
      </div>
    </Layout>
  )
}

export default MinimalVotegrity