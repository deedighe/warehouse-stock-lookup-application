const cds = require('@sap/cds')
const { executeHttpRequest } = require('@sap-cloud-sdk/http-client')

module.exports = cds.service.impl(async function () {

  const { WarehousePhysicalStockProductsExt } = this.entities;
  const external = await cds.connect.to('WHSEPHYSICALSTOCKPRODUCTS');

  this.on('READ', 'WarehousePhysicalStockProductsExt', async req => {
    return await external.run(req.query);
  });

  this.on('READ', WarehousePhysicalStockProductsExt, async req => {
    try {

      // Local run (cds watch) without CF bindings
      if (!process.env.VCAP_SERVICES) {
        req._.odataCount = 0
        return []
      }

      const select = req.query?.SELECT || {}
      const limit = select.limit || {}

      const top = limit.rows?.val ?? 50
      const skip = limit.offset?.val ?? 0

      let filters = []

      if (Array.isArray(select.where)) {
        let expr = []
        for (const token of select.where) {
          if (token.ref) expr.push(token.ref[0])
          else if (token.val !== undefined) expr.push(`'${token.val}'`)
          else if (typeof token === 'string') expr.push(token)
        }
        if (expr.length) filters.push(expr.join(' '))
      }

      const query = [
        filters.length ? `$filter=${filters.join(' and ')}` : '',
        `$top=${top}`,
        `$skip=${skip}`,
        `$count=true`
      ].filter(Boolean).join('&')

      const response = await executeHttpRequest(
        { destinationName: 'HMF_2023_HTTPS' },
        {
          method: 'GET',
          url:
            `/sap/opu/odata4/sap/api_whse_physstockprod/srvd_a2x/` +
            `sap/whsephysicalstockproducts/0001/WarehousePhysicalStockProducts?${query}`
        }
      )

      const rows = response.data.value || []

      // IMPORTANT: CAP expects count like this
      req._.odataCount = response.data['@odata.count'] || 0

      return rows

    } catch (e) {
      console.error('EWM API ERROR:', e)
      req.error(500, 'Failed to retrieve warehouse stock data')
    }
  })
})



// const cds = require('@sap/cds')
// const { executeHttpRequest } = require('@sap-cloud-sdk/http-client')

// module.exports = cds.service.impl(async function () {

// const { WarehouseStock } = this.entities
// this.on('READ', WarehouseStock, async req => {
//   try {


//     if (!process.env.VCAP_SERVICES) {
//   return []
// }

//     const select = req.query && req.query.SELECT ? req.query.SELECT : {}

//     const limit = select.limit || {}

//     const top =
//       limit.rows && typeof limit.rows.val === 'number'
//         ? limit.rows.val
//         : 50

//     const skip =
//       limit.offset && typeof limit.offset.val === 'number'
//         ? limit.offset.val
//         : 0

//     let filters = []

//     if (Array.isArray(select.where)) {
//       let expr = []
//       for (const token of select.where) {
//         if (token.ref) {
//           expr.push(token.ref[0])
//         } else if (token.val !== undefined) {
//           expr.push(`'${token.val}'`)
//         } else if (token === 'and') {
//           filters.push(expr.join(' '))
//           expr = []
//         }
//       }
//       if (expr.length) {
//         filters.push(expr.join(' '))
//       }
//     }

//     const filterQuery = filters.length
//       ? `$filter=${filters.join(' and ')}`
//       : ''

//     const query = [
//       filterQuery,
//       `$top=${top}`,
//       `$skip=${skip}`,
//       `$count=true`
//     ].filter(Boolean).join('&')

//     const response = await executeHttpRequest(
//       { destinationName: 'HMF_2023_HTTPS' },
//       {
//         method: 'GET',
//         url: `/sap/opu/odata4/sap/api_whse_physstockprod/srvd_a2x/sap/whsephysicalstockproducts/0001/WarehousePhysicalStockProducts?${query}`
//        //url: `/sap/opu/odata4/sap/api_whse_physstockprod/srvd_a2x/sap/whsephysicalstockproducts/0001/WarehousePhysicalStockProducts?$top=1&$count=true`
//       }
//     )

//     const data = response.data.value || []
//     data.$count = response.data['@odata.count'] || 0
//     return data

//   } catch (e) {
//     console.error(e)
//     req.error(500, e.message)
//   }
// })
// })

// this.on('READ', WarehouseStock, async req => {

// try {

//  const top =
//   select.limit && select.limit.rows && select.limit.rows.val
//     ? select.limit.rows.val
//     : 50

// const skip =
//   select.limit && select.limit.offset && select.limit.offset.val
//     ? select.limit.offset.val
//     : 0

//   let filters = []

// if (Array.isArray(select.where)) {
//   let expr = []
//   for (const token of select.where) {
//     if (token.ref) {
//       expr.push(token.ref[0])
//     } else if (token.val !== undefined) {
//       expr.push(`'${token.val}'`)
//     } else if (token === 'and') {
//       filters.push(expr.join(' '))
//       expr = []
//     }
//   }
//   if (expr.length) filters.push(expr.join(' '))
// }


//   const select = req.query.SELECT

//   if (select.limit) {
//     top = select.limit.rows.val
//     skip = select.limit.offset.val
//   }

//   if (select.where) {
//     let buffer = []
//     for (const element of select.where) {
//       if (element.ref) {
//         buffer.push(element.ref[0])
//       } else if (element.val !== undefined) {
//         buffer.push(`'${element.val}'`)
//       } else if (element === 'and') {
//         filters.push(buffer.join(' '))
//         buffer = []
//       }
//     }
//     if (buffer.length > 0) {
//       filters.push(buffer.join(' '))
//     }
//   }

//   const filterString = filters.length > 0
//     ? `$filter=${filters.join(' and ')}`
//     : ''

//   const queryParams = [
//     filterString,
//     `$top=${top}`,
//     `$skip=${skip}`,
//     `$count=true`
//   ].filter(Boolean).join('&')

//   const response = await executeHttpRequest(
//     { destinationName: 'HMF_2023_HTTPS' },
//     {
//       method: 'GET',
//       url: `/sap/opu/odata4/sap/api_whse_physstockprod/srvd_a2x/sap/whsephysicalstockproducts/0001/WarehousePhysicalStockProducts?${queryParams}`
//     }
//   )

//   const data = response.data.value || []
//   data.$count = response.data['@odata.count'] || 0

//   return data

// }catch (e) {
//   console.error('EWM API CALL FAILED')
//   console.error('Message:', e.message)
//   console.error('Stack:', e.stack)
//   console.error('Response:', e.response?.data)
//   console.error('Status:', e.response?.status)

//   req.error(500, e.message)
// }



// })

