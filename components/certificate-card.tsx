"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ExternalLink, Award, Calendar, Building } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

type CertificateCardProps = {
  title: string
  organization: string
  date: string
  description: string
  image: string
  verificationUrl?: string
  skills: string[]
  type: "internship" | "course" | "certification"
}

export default function CertificateCard({
  title,
  organization,
  date,
  description,
  image,
  verificationUrl,
  skills,
  type,
}: CertificateCardProps) {
  const [imageError, setImageError] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const getTypeIcon = () => {
    switch (type) {
      case "internship":
        return <Building className="w-4 h-4" />
      case "course":
        return <Award className="w-4 h-4" />
      case "certification":
        return <Award className="w-4 h-4" />
      default:
        return <Award className="w-4 h-4" />
    }
  }

  const getTypeColor = () => {
    switch (type) {
      case "internship":
        return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      case "course":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400"
      case "certification":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400"
      default:
        return "bg-gray-500/10 text-gray-600 dark:text-gray-400"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Card className="overflow-hidden bg-white/5 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all duration-300 h-full">
        <div className="relative">
          {/* Certificate Image */}
          <div className="relative h-48 overflow-hidden">
            {!imageError ? (
              <Image
                src={image || "/placeholder.svg"}
                alt={`${title} Certificate`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                onError={() => setImageError(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center">
                <Award className="w-16 h-16 text-emerald-400/50" />
              </div>
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Type Badge */}
            <div className="absolute top-3 left-3">
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getTypeColor()}`}>
                {getTypeIcon()}
                <span className="capitalize">{type}</span>
              </div>
            </div>

            {/* Verification Link */}
            {verificationUrl && (
              <div className="absolute top-3 right-3">
                <motion.a
                  href={verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ExternalLink className="w-4 h-4" />
                </motion.a>
              </div>
            )}
          </div>

          <CardContent className="p-6">
            {/* Title and Organization */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 line-clamp-2">{title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Building className="w-4 h-4" />
                <span>{organization}</span>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">{description}</p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2">
              {skills.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full"
                >
                  {skill}
                </span>
              ))}
              {skills.length > 4 && (
                <span className="px-2 py-1 text-xs bg-gray-500/10 text-gray-600 dark:text-gray-400 rounded-full">
                  +{skills.length - 4} more
                </span>
              )}
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  )
}
