import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "../../../components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { MapPin, Plane, Calendar, Shield, Heart, MessageCircle, Bell, Settings, Globe } from "lucide-react"

import Link from "next/link"
import { Globe, Mail, Lock, ArrowLeft } from "lucide-react"
import { Button } from "../../../components/ui/Button"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/Card"


export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Se tiene que pensar</h1>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard" className="text-blue-600 font-medium">
              Dashboard
            </Link>
            <Link href="/travel-map" className="text-gray-600 hover:text-blue-600 dark:text-gray-300">
              Mapa
            </Link>
            <Link href="/chat-assistant" className="text-gray-600 hover:text-blue-600 dark:text-gray-300">
              Asistente
            </Link>
            <Link href="/travel-guides" className="text-gray-600 hover:text-blue-600 dark:text-gray-300">
              Guías
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Avatar>
              <AvatarImage src="/generic-user-avatar.png" />
              <AvatarFallback>JP</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">¡Bienvenido de vuelta, Juan!</h2>
          <p className="text-gray-600 dark:text-gray-300">Tu próximo viaje a Tokio, Japón está en 15 días</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Trip */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="h-5 w-5 text-blue-600" />
                  Próximo Viaje
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Tokio, Japón</h3>
                    <p className="text-gray-600 dark:text-gray-300">15 - 22 Enero 2024</p>
                  </div>
                  <Badge variant="secondary">
                    <Calendar className="h-4 w-4 mr-1" />
                    15 días
                  </Badge>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Preparación del viaje</span>
                    <span className="text-sm font-medium">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6">
                  <Button variant="outline" className="justify-start bg-transparent" asChild>
                    <Link href="/travel-map">
                      <MapPin className="h-4 w-4 mr-2" />
                      Ver en Mapa
                    </Link>
                  </Button>
                  <Button variant="outline" className="justify-start bg-transparent" asChild>
                    <Link href="/chat-assistant">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      Preguntar
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Health & Safety */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-green-600" />
                  Información Sanitaria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div>
                      <p className="font-medium text-green-800 dark:text-green-200">Vacunas al día</p>
                      <p className="text-sm text-green-600 dark:text-green-300">No se requieren vacunas adicionales</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      ✓ Completo
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <div>
                      <p className="font-medium text-yellow-800 dark:text-yellow-200">Seguro de viaje</p>
                      <p className="text-sm text-yellow-600 dark:text-yellow-300">Recomendado para Japón</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Contratar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cultural Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-600" />
                  Consejos Culturales
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="font-medium text-blue-800 dark:text-blue-200">Saludo tradicional</p>
                    <p className="text-sm text-blue-600 dark:text-blue-300">
                      Inclina ligeramente la cabeza al saludar. Evita el contacto físico.
                    </p>
                  </div>
                  <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="font-medium text-purple-800 dark:text-purple-200">En el transporte</p>
                    <p className="text-sm text-purple-600 dark:text-purple-300">
                      Mantén silencio en trenes y metros. Es considerado de mala educación hablar por teléfono.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link href="/travel-map">
                    <MapPin className="h-4 w-4 mr-2" />
                    Explorar Destino
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/chat-assistant">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Chatbot IA
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                  <Link href="/travel-guides">
                    <Globe className="h-4 w-4 mr-2" />
                    Guías de Viaje
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Información actualizada</p>
                    <p className="text-xs text-gray-500">Requisitos de entrada para Japón</p>
                    <p className="text-xs text-gray-400">Hace 2 horas</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Vacuna registrada</p>
                    <p className="text-xs text-gray-500">COVID-19 actualizada</p>
                    <p className="text-xs text-gray-400">Hace 1 día</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium">Guía consultada</p>
                    <p className="text-xs text-gray-500">Etiqueta en restaurantes japoneses</p>
                    <p className="text-xs text-gray-400">Hace 2 días</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profile Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Mi Perfil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src="/generic-user-avatar.png" />
                    <AvatarFallback>JP</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Juan Pérez</p>
                    <p className="text-sm text-gray-500">Viajero frecuente</p>
                  </div>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Viajes completados</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">Países visitados</span>
                    <span className="font-medium">8</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Configurar Perfil
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
