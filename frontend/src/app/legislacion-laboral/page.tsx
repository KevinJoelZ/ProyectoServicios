import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

export default function LegislacionLaboralPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 flex flex-col">
      <Navbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
            Marco Legal Ecuatoriano
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Información relevante sobre la legislación laboral en Ecuador para emprendedores y trabajadores independientes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Constitución del Ecuador</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Artículo 326:</strong> El trabajo es un derecho y un deber social. El Estado garantizará el derecho al trabajo y promoverá su pleno ejercicio.
                </p>
                <p>
                  <strong>Artículo 327:</strong> Se reconoce el derecho a la libre asociación y a la negociación colectiva.
                </p>
                <p>
                  <strong>Artículo 334:</strong> El Estado determinará el salario mínimo vital.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Código del Trabajo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Jornada Laboral:</strong> Máximo 40 horas semanales para el sector privado.
                </p>
                <p>
                  <strong>Horas Suplementarias:</strong> Recargo del 50% sobre el salario básico.
                </p>
                <p>
                  <strong>Horas Extraordinarias:</strong> Recargo del 100% sobre el salario básico.
                </p>
                <p>
                  <strong>Vacaciones:</strong> 15 días laborables por cada año de trabajo.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Décimos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Décimo Tercero:</strong> Pago equivalente a un salario básico unificado por año de trabajo, pagado en diciembre.
                </p>
                <p>
                  <strong>Décimo Cuarto:</strong> Pago equivalente a un salario básico unificado por año de trabajo, pagado en marzo.
                </p>
                <p>
                  <strong>Fondo de Reserva:</strong> 8.33% del salario mensual para trabajadores con más de un año de antigüedad.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>IESS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Aportación Patronal:</strong> 12.15% del salario.
                </p>
                <p>
                  <strong>Aportación Personal:</strong> 9.35% del salario.
                </p>
                <p>
                  <strong>Seguro General:</strong> Protección en salud, riesgos del trabajo, maternidad, invalidez, muerte y vejez.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Contratos Laborales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Contrato a Tiempo Indeterminado:</strong> Sin fecha de terminación establecida.
                </p>
                <p>
                  <strong>Contrato a Plazo Fijo:</strong> Duración máxima de 3 años, renovable.
                </p>
                <p>
                  <strong>Contrato Ocasional:</strong> Para trabajos temporales, máximo 30 días.
                </p>
                <p>
                  <strong>Contrato por Obra Certa:</strong> Hasta la conclusión de la obra.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Seguridad y Salud Ocupacional</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  <strong>Obligaciones del Empleador:</strong> Proporcionar condiciones de trabajo seguras y saludables.
                </p>
                <p>
                  <strong>EPP:</strong> Equipo de Protección Personal obligatorio en trabajos de riesgo.
                </p>
                <p>
                  <strong>Capacitación:</strong> Formación continua en seguridad laboral.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Consideraciones para Emprendedores</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                <p>
                  Como emprendedor independiente, debes considerar:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Registro en el SRI como persona natural obligada a llevar contabilidad</li>
                  <li>Afiliación voluntaria al IESS</li>
                  <li>Emisión de facturas electrónicas</li>
                  <li>Declaración de impuestos (IVA, IR)</li>
                  <li>Contratos de prestación de servicios con clientes</li>
                  <li>Reserva de fondos para impuestos y seguridad social</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
