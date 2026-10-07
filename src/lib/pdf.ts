import type { Order, Delivery } from './types';
import { site } from '../config';

export function printThermalReceipt(order: Order): void {
  const receiptWindow = window.open('', '_blank', 'width=400,height=600');
  if (!receiptWindow) return;

  const itemsHtml = order.items
    .map(
      (item) => `
    <tr>
      <td style="padding: 4px 0;">${item.produitNom} ${item.variantNom ? `(${item.variantNom})` : ''} x${item.quantite}</td>
      <td style="text-align: right; padding: 4px 0;">${(item.prixVente * item.quantite).toLocaleString('fr-FR')} FCFA</td>
    </tr>
  `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Ticket ${order.numeroFacture}</title>
      <style>
        body { font-family: 'Courier New', Courier, monospace; width: 80mm; margin: 0 auto; padding: 10px; font-size: 12px; color: #000; }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .bold { font-weight: bold; }
        .header { border-bottom: 1px dashed #000; padding-bottom: 8px; margin-bottom: 8px; }
        .footer { border-top: 1px dashed #000; pt-8px; margin-top: 12px; text-align: center; font-size: 10px; }
        table { width: 100%; border-collapse: collapse; }
        .total-row { border-top: 1px solid #000; font-size: 14px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header text-center">
        <h2 style="margin: 0; font-size: 16px;">${site.nom}</h2>
        <div>${site.slogan}</div>
        <div>Tél: ${site.telephone}</div>
        <div>Tél OM: ${site.orangeMoney}</div>
        <div>${site.adresse}</div>
      </div>
      
      <div style="margin-bottom: 8px;">
        <div><b>N° Ticket:</b> ${order.numeroFacture}</div>
        <div><b>Date:</b> ${new Date(order.date).toLocaleString('fr-FR')}</div>
        <div><b>Client:</b> ${order.nomClient || 'Comptoir'}</div>
        <div><b>Canal:</b> ${order.canal.toUpperCase()}</div>
      </div>

      <table>
        <thead>
          <tr style="border-bottom: 1px solid #000;">
            <th style="text-align: left;">Article</th>
            <th style="text-align: right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <div style="margin-top: 10px; border-top: 1px dashed #000; padding-top: 6px;">
        ${order.remise > 0 ? `<div style="display:flex; justify-content:space-between;"><span>Remise:</span><span>-${order.remise.toLocaleString('fr-FR')} FCFA</span></div>` : ''}
        <div style="display:flex; justify-content:space-between; font-size: 14px; font-weight: bold; margin-top: 4px;">
          <span>NET À PAYER:</span>
          <span>${order.total.toLocaleString('fr-FR')} FCFA</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-top: 2px;">
          <span>Montant Réglé:</span>
          <span>${order.montantPaye.toLocaleString('fr-FR')} FCFA</span>
        </div>
        ${order.soldeDu > 0 ? `<div style="display:flex; justify-content:space-between; color: red; font-weight: bold;"><span>SOLDE RESTANT:</span><span>${order.soldeDu.toLocaleString('fr-FR')} FCFA</span></div>` : ''}
      </div>

      <div class="footer">
        <p>Merci pour votre achat !</p>
        <p>Garantie & Sav: ${site.telephone}</p>
        <p>*** Konaté Service Gym & Fitness ***</p>
      </div>

      <script>
        window.onload = function() {
          window.print();
        }
      </script>
    </body>
    </html>
  `;

  receiptWindow.document.write(html);
  receiptWindow.document.close();
}

export function generateInvoicePDF(order: Order): void {
  const printWindow = window.open('', '_blank', 'width=800,height=900');
  if (!printWindow) return;

  const itemsRows = order.items
    .map(
      (item, i) => `
    <tr style="border-bottom: 1px solid #e2e8f0;">
      <td style="padding: 10px; text-align: center;">${i + 1}</td>
      <td style="padding: 10px;">
        <div style="font-weight: bold;">${item.produitNom}</div>
        <div style="font-size: 12px; color: #64748b;">Variante: ${item.variantNom} ${item.numeroSerie ? `| N° Série: ${item.numeroSerie}` : ''}</div>
      </td>
      <td style="padding: 10px; text-align: center;">${item.quantite}</td>
      <td style="padding: 10px; text-align: right;">${item.prixVente.toLocaleString('fr-FR')} FCFA</td>
      <td style="padding: 10px; text-align: right; font-weight: bold;">${(item.prixVente * item.quantite).toLocaleString('fr-FR')} FCFA</td>
    </tr>
  `
    )
    .join('');

  const paymentsRows = order.payments
    .map(
      (p) => `
    <tr style="font-size: 12px; color: #334155;">
      <td style="padding: 4px 8px;">Paiement ${p.mode === 'orange_money' ? 'Orange Money' : 'Espèces'}:</td>
      <td style="padding: 4px 8px; text-align: right; font-weight: bold;">${p.montant.toLocaleString('fr-FR')} FCFA ${p.referenceOm ? `(Réf: ${p.referenceOm})` : ''}</td>
    </tr>
  `
    )
    .join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>FACTURE ${order.numeroFacture} - ${site.nom}</title>
      <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; margin: 0; padding: 40px; color: #0f172a; background: #fff; }
        .invoice-box { max-width: 800px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); }
        .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 20px; }
        .brand-title { font-size: 26px; font-weight: 900; color: #0f172a; letter-spacing: -0.5px; }
        .brand-accent { color: #84a30c; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: bold; background: #e2e8f0; color: #0f172a; text-transform: uppercase; }
        .badge-success { background: #dcfce7; color: #15803d; }
        .badge-warning { background: #fef3c7; color: #b45309; }
        .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 24px 0; font-size: 14px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th { background: #0f172a; color: #ffffff; text-align: left; padding: 10px; font-size: 13px; font-text-transform: uppercase; }
        .totals-table { width: 320px; margin-left: auto; margin-top: 20px; font-size: 14px; }
        .totals-table td { padding: 6px 10px; }
        .total-final { font-size: 18px; font-weight: bold; background: #f8fafc; border-top: 2px solid #0f172a; border-bottom: 2px solid #0f172a; }
        .footer { margin-top: 40px; border-top: 1px solid #e2e8f0; padding-top: 16px; text-align: center; font-size: 12px; color: #64748b; }
      </style>
    </head>
    <body>
      <div class="invoice-box">
        <div class="header">
          <div>
            <div class="brand-title">KONATÉ <span class="brand-accent">SERVICE</span></div>
            <div style="font-size: 13px; color: #475569; margin-top: 4px;">${site.slogan}</div>
            <div style="font-size: 12px; color: #64748b;">Bamako, Mali | Tél: ${site.telephone} | Orange Money: ${site.orangeMoney}</div>
          </div>
          <div style="text-align: right;">
            <h1 style="margin: 0; font-size: 24px; color: #0f172a;">FACTURE</h1>
            <div style="font-size: 14px; font-weight: bold; color: #475569;">${order.numeroFacture}</div>
            <div style="margin-top: 6px;">
              <span class="badge ${order.statut === 'payee' ? 'badge-success' : 'badge-warning'}">
                ${order.statut === 'payee' ? 'PAYÉE' : order.statut === 'partiellement_payee' ? 'ACOMPTE PAYÉ' : 'EN ATTENTE'}
              </span>
            </div>
          </div>
        </div>

        <div class="details-grid">
          <div>
            <h4 style="margin: 0 0 6px 0; color: #0f172a;">FACTURÉ À :</h4>
            <div><b>Nom Client :</b> ${order.nomClient || 'Client Comptoir'}</div>
            <div><b>Téléphone / WhatsApp :</b> ${order.telephoneClient || 'N/A'}</div>
            <div><b>Mode :</b> ${order.mode === 'livraison' ? 'Livraison à domicile' : 'Retrait en boutique'}</div>
          </div>
          <div>
            <h4 style="margin: 0 0 6px 0; color: #0f172a;">DÉTAILS VENTE :</h4>
            <div><b>Date d'émission :</b> ${new Date(order.date).toLocaleDateString('fr-FR')}</div>
            <div><b>Canal de vente :</b> ${order.canal === 'whatsapp' ? 'WhatsApp' : 'Comptoir boutique'}</div>
            <div><b>Garantie boutique :</b> Incluse selon article</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="text-align: center; width: 40px;">#</th>
              <th>Désignation de l'article</th>
              <th style="text-align: center; width: 80px;">Qté</th>
              <th style="text-align: right; width: 130px;">Prix Unitaire</th>
              <th style="text-align: right; width: 140px;">Total FCFA</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
        </table>

        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-top: 20px;">
          <div style="max-width: 380px; font-size: 12px; background: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">
            <div style="font-weight: bold; color: #0f172a; margin-bottom: 4px;">Modalités & Règlements :</div>
            <table>${paymentsRows}</table>
            ${order.notes ? `<div style="margin-top: 8px; color: #64748b;"><b>Notes:</b> ${order.notes}</div>` : ''}
          </div>

          <table class="totals-table">
            <tr>
              <td>Sous-total :</td>
              <td style="text-align: right;">${order.sousTotal.toLocaleString('fr-FR')} FCFA</td>
            </tr>
            ${order.remise > 0 ? `<tr><td style="color: #ef4444;">Remise accordée :</td><td style="text-align: right; color: #ef4444;">-${order.remise.toLocaleString('fr-FR')} FCFA</td></tr>` : ''}
            <tr>
              <td>Frais de livraison :</td>
              <td style="text-align: right; color: #16a34a; font-weight: bold;">0 FCFA (OFFERTE)</td>
            </tr>
            <tr class="total-final">
              <td>NET À PAYER :</td>
              <td style="text-align: right; color: #0f172a;">${order.total.toLocaleString('fr-FR')} FCFA</td>
            </tr>
            <tr>
              <td>Montant Encaissé :</td>
              <td style="text-align: right; font-weight: bold;">${order.montantPaye.toLocaleString('fr-FR')} FCFA</td>
            </tr>
            ${order.soldeDu > 0 ? `<tr><td style="color: #dc2626; font-weight: bold;">SOLDE RESTANT :</td><td style="text-align: right; color: #dc2626; font-weight: bold;">${order.soldeDu.toLocaleString('fr-FR')} FCFA</td></tr>` : ''}
          </table>
        </div>

        <div class="footer">
          <p>Konaté Service - Boutique de matériel de gym & fitness - Bamako, Mali</p>
          <p>Merci de votre confiance. Pour toute assistance ou support sous garantie, contactez le ${site.telephone}</p>
        </div>
      </div>

      <script>
        window.onload = function() { window.print(); }
      </script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}

export function generateDeliveryNotePDF(delivery: Delivery): void {
  const printWindow = window.open('', '_blank', 'width=800,height=900');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>BON DE LIVRAISON ${delivery.numeroFacture} - ${site.nom}</title>
      <style>
        body { font-family: 'Helvetica Neue', Arial, sans-serif; padding: 40px; color: #0f172a; }
        .box { max-width: 800px; margin: auto; border: 2px solid #0f172a; padding: 32px; border-radius: 12px; }
        .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0f172a; padding-bottom: 16px; }
        .title { font-size: 24px; font-weight: 900; }
        .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; font-size: 14px; }
        .card { background: #f8fafc; border: 1px solid #cbd5e1; padding: 16px; border-radius: 8px; }
        .signatures { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 60px; pt-20px; }
        .sig-box { border-top: 1px dashed #000; padding-top: 8px; height: 80px; text-align: center; font-size: 12px; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="box">
        <div class="header">
          <div>
            <div class="title">KONATÉ SERVICE</div>
            <div>Boutique Matériel Gym & Fitness - Bamako</div>
            <div>Tél: ${site.telephone}</div>
          </div>
          <div style="text-align: right;">
            <h2 style="margin: 0;">BON DE LIVRAISON</h2>
            <div style="font-weight: bold; color: #475569;">N° ${delivery.numeroFacture}</div>
            <div>Date: ${delivery.dateSouhaitee}</div>
          </div>
        </div>

        <div class="grid">
          <div class="card">
            <h3 style="margin-top:0;">INFORMATIONS DESTINATAIRE</h3>
            <div><b>Nom du Client:</b> ${delivery.nomClient}</div>
            <div><b>Téléphone WhatsApp:</b> ${delivery.telephoneClient}</div>
            <div><b>Quartier:</b> ${delivery.quartier}</div>
            <div><b>Adresse / Repère:</b> ${delivery.adresse} ${delivery.pointRepere ? `(${delivery.pointRepere})` : ''}</div>
          </div>
          <div class="card">
            <h3 style="margin-top:0;">DÉTAILS LIVRAISON</h3>
            <div><b>Créneau horaire:</b> ${delivery.creneau}</div>
            <div><b>Livreur désigné:</b> ${delivery.livreur}</div>
            <div><b>Statut Livraison:</b> LIVRAISON GRATUITE</div>
            ${delivery.montantEncaisse ? `<div style="color: red; font-weight: bold; margin-top: 6px;">À encaisser sur place: ${delivery.montantEncaisse.toLocaleString('fr-FR')} FCFA</div>` : ''}
          </div>
        </div>

        <div style="margin-top: 30px; background: #eff6ff; padding: 16px; border-radius: 8px; border: 1px solid #bfdbfe; font-size: 13px;">
          <b>Remarque pour le client :</b> Veuillez vérifier la conformité du matériel de gym livré avant de signer ce bon.
        </div>

        <div class="signatures">
          <div class="sig-box">
            Signature & Pièce d'identité du Client<br>(Précédé de "Bon pour réception")
          </div>
          <div class="sig-box">
            Signature du Livreur Konaté Service<br>Date & heure de remise
          </div>
        </div>
      </div>
      <script>window.onload = function() { window.print(); }</script>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}
