
const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxmdt0hEY4bgQbZOwCqV89qlzGQGVC5jxTUCFDR88qp0doLkY0mYbp0Zw7ZsBTmPBgp/exec";

export async function POST(request) {
  try {
    const data = await request.json();

    const respuesta = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(data),
      redirect: "follow",
      cache: "no-store",
    });

    const resultado = await respuesta.json();

    if (!resultado.ok) {
      return Response.json(
        { ok: false, error: resultado.error || "No se pudo guardar." },
        { status: 400 }
      );
    }

    return Response.json({ ok: true });
  } catch (error) {
    return Response.json(
      { ok: false, error: "No se pudo enviar la confirmación." },
      { status: 500 }
    );
  }
}
