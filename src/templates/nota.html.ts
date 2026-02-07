export const notaHtml = (data: {
  namaStan: string;
  logoUrl?: string;
  orderId: number;
  tanggal: string;
  jam: string;
  items: {
    namaMenu: string;
    harga: number;
    diskonPersen?: number;
    qty: number;
  }[];
}) => {
  const formatRp = (n: number) =>
    "Rp" + n.toLocaleString("id-ID");

  const rows = data.items
    .map((item) => {
      const diskon = item.diskonPersen ?? 0;
      const hargaDiskon =
        item.harga - item.harga * (diskon / 100);
      const subtotal = hargaDiskon * item.qty;

      return `
      <tr>
        <td class="col-menu">${item.namaMenu}</td>

        <td class="col-number">
          ${
            diskon
              ? `
                <div class="harga-awal">
                  ${formatRp(item.harga)}
                </div>
                <div class="harga-diskon">
                  ${formatRp(hargaDiskon)}
                </div>
              `
              : `<div>${formatRp(item.harga)}</div>`
          }
        </td>

        <td class="col-number">${diskon ? diskon + "%" : "-"}</td>
        <td class="col-qty">${item.qty}</td>
        <td class="col-number">${formatRp(subtotal)}</td>
      </tr>
    `;
    })
    .join("");

  const total = data.items.reduce((sum, item) => {
    const diskon = item.diskonPersen ?? 0;
    const hargaDiskon =
      item.harga - item.harga * (diskon / 100);
    return sum + hargaDiskon * item.qty;
  }, 0);

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  body {
    width: 58mm;
    margin: 0 auto;
    padding: 6px;
    font-family: 'Courier New', monospace;
    font-size: 11px;
    color: #000;
    background: #fff;
    line-height: 1.3;
  }

  .center {
    text-align: center;
  }

  .stan-name {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 6px;
    text-transform: uppercase;
  }

  .info-row {
    display: flex;
    justify-content: space-between;
    padding: 2px 0;
    font-size: 10px;
  }

  .separator {
    margin: 6px 0;
    text-align: center;
    font-weight: bold;
    border-top: 1px dashed #000;
    border-bottom: 1px dashed #000;
    padding: 3px 0;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 10px;
    margin-top: 4px;
  }

  thead th {
    padding: 4px 2px;
    border-top: 1px solid #000;
    border-bottom: 2px solid #000;
    text-align: center;
    font-weight: bold;
  }

  tbody td {
    padding: 4px 2px;
    border-bottom: 1px dotted #aaa;
    vertical-align: middle;
  }

  th, td {
    border-right: 1px solid #ccc;
  }

  th:last-child,
  td:last-child {
    border-right: none;
  }

  .col-menu {
    width: 38%;
    text-align: left;
    word-wrap: break-word;
  }

  .col-number {
    width: 16%;
    text-align: right;
    white-space: nowrap;
  }

  .col-qty {
    width: 8%;
    text-align: center;
  }

  .harga-awal {
    text-decoration: line-through;
    font-size: 9px;
    color: #555;
  }

  .harga-diskon {
    font-weight: bold;
    font-size: 10px;
  }

  .total-section {
    margin-top: 6px;
    padding-top: 4px;
    border-top: 2px solid #000;
  }

  .total-row {
    display: flex;
    justify-content: space-between;
    font-weight: bold;
  }

  .total-label {
    font-size: 13px;
  }

  .total-value {
    font-size: 14px;
  }

  .footer {
    margin-top: 8px;
    padding-top: 4px;
    border-top: 1px dashed #000;
    text-align: center;
    font-size: 9px;
  }

  @media print {
    body {
      padding: 4px;
      font-size: 10px;
    }
  }
</style>
</head>

<body>
  <div class="center">
    <div class="stan-name">${data.namaStan}</div>
  </div>

  <div class="info-row">
    <div>ID</div>
    <div>#${data.orderId}</div>
  </div>

  <div class="info-row">
    <div>Tanggal</div>
    <div>${data.tanggal}</div>
  </div>

  <div class="info-row">
    <div>Jam</div>
    <div>${data.jam}</div>
  </div>

  <div class="separator">DETAIL PESANAN</div>

  <table>
    <thead>
      <tr>
        <th class="col-menu">Menu</th>
        <th class="col-number">Harga</th>
        <th class="col-number">Diskon</th>
        <th class="col-qty">Qty</th>
        <th class="col-number">Subtotal</th>
      </tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>

  <div class="total-section">
    <div class="total-row">
      <div class="total-label">TOTAL</div>
      <div class="total-value">${formatRp(total)}</div>
    </div>
  </div>

  <div class="footer">
    <div><strong>TERIMA KASIH</strong></div>
    <div>Atas kunjungan Anda</div>
    <div>${new Date().getFullYear()} © ${data.namaStan}</div>
  </div>
</body>
</html>
`;
};
